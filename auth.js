// Aceitar pedido de amizade
router.post('/accept-friend', (req, res) => {
  const { from } = req.body;
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: 'Não autenticado.' });
  let username;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    username = decoded.username;
  } catch {
    return res.status(401).json({ message: 'Token inválido.' });
  }
  let users = readUsers();
  const myUser = users.find(u => u.username === username);
  const fromUser = users.find(u => u.username === from);
  if (!myUser || !fromUser) return res.status(404).json({ message: 'Usuário não encontrado.' });
  myUser.friendRequests = myUser.friendRequests.filter(u => u !== from);
  if (!myUser.friends.includes(from)) myUser.friends.push(from);
  if (!fromUser.friends.includes(username)) fromUser.friends.push(username);
  saveUsers(users);
  res.json({ message: 'Pedido aceito!' });
});

// Recusar pedido de amizade
router.post('/decline-friend', (req, res) => {
  const { from } = req.body;
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: 'Não autenticado.' });
  let username;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    username = decoded.username;
  } catch {
    return res.status(401).json({ message: 'Token inválido.' });
  }
  let users = readUsers();
  const myUser = users.find(u => u.username === username);
  if (!myUser) return res.status(404).json({ message: 'Usuário não encontrado.' });
  myUser.friendRequests = myUser.friendRequests.filter(u => u !== from);
  saveUsers(users);
  res.json({ message: 'Pedido recusado.' });
});
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { readUsers, saveUsers } = require('../utils/localdb');
// Listar todos os usuários (apenas username)
router.get('/users', (req, res) => {
  const users = require('../utils/localdb').readUsers();
  res.json(users.map(u => ({ username: u.username, email: u.email, lastOnline: u.lastOnline, friends: u.friends, friendRequests: u.friendRequests }))); 
});

// Buscar usuário por nome ou email, retorna status e última vez online
router.get('/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  const users = readUsers();
  const found = users.filter(u => u.username.toLowerCase().includes(q) || (u.email && u.email.toLowerCase().includes(q)));
  // online status
  const onlineUsers = req.app.get('onlineUsers') || {};
  res.json(found.map(u => ({
    username: u.username,
    email: u.email,
    online: !!onlineUsers[u.username],
    lastOnline: u.lastOnline,
    friends: u.friends,
    friendRequests: u.friendRequests
  })));
});

// Enviar solicitação de amizade
router.post('/friend-request', (req, res) => {
  const { to } = req.body;
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: 'Não autenticado.' });
  let username;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    username = decoded.username;
  } catch {
    return res.status(401).json({ message: 'Token inválido.' });
  }
  let users = readUsers();
  const fromUser = users.find(u => u.username === username);
  const toUser = users.find(u => u.username === to);
  if (!toUser) return res.status(404).json({ message: 'Usuário não encontrado.' });
  if (toUser.friendRequests.includes(username)) return res.status(409).json({ message: 'Solicitação já enviada.' });
  toUser.friendRequests.push(username);
  saveUsers(users);
  // Emitir notificação em tempo real
  if (req.app && req.app.get('io')) {
    req.app.get('io').emit('notify', { to: to, msg: `${username} lhe enviou um pedido de amizade!` });
  }
  res.json({ message: 'Solicitação enviada.' });
});

// Cadastro de usuário (máximo 2)
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Preencha todos os campos.' });
    }
    const users = readUsers();
    if (users.length >= 2) {
      return res.status(403).json({ message: 'Limite de usuários atingido.' });
    }
    if (users.find(u => u.username === username || u.email === email)) {
      return res.status(409).json({ message: 'Usuário ou e-mail já cadastrado.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, email, password: hashedPassword });
    saveUsers(users);
    res.status(201).json({ message: 'Usuário cadastrado com sucesso!' });
  } catch (err) {
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const users = readUsers();
    const user = users.find(u => u.username === username);
    if (!user) return res.status(401).json({ message: 'Usuário ou senha inválidos.' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Usuário ou senha inválidos.' });
    const token = jwt.sign({ username: user.username }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.cookie('token', token, { httpOnly: true, secure: false, sameSite: 'strict' });
    res.json({ message: 'Login realizado com sucesso!' });
  } catch (err) {
    res.status(500).json({ message: 'Erro no servidor.' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logout realizado.' });
});

module.exports = router;
