// Utilitário para ler e salvar dados JSON
const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, '../../data/users.json');
const messagesPath = path.join(__dirname, '../../data/messages.json');

function readUsers() {
  try {
    let users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));
    // Garantir campos lastOnline e friends
    users.forEach(u => {
      if (!u.lastOnline) u.lastOnline = null;
      if (!u.friends) u.friends = [];
      if (!u.friendRequests) u.friendRequests = [];
    });
    return users;
  } catch {
    return [];
  }
}
function saveUsers(users) {
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
}
function readMessages() {
  try {
    return JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
  } catch {
    return [];
  }
}
function saveMessages(messages) {
  fs.writeFileSync(messagesPath, JSON.stringify(messages, null, 2));
}
module.exports = { readUsers, saveUsers, readMessages, saveMessages };
