ssconst express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { readMessages } = require('../utils/localdb');

// Buscar mensagens
router.get('/', auth, (req, res) => {
  try {
    const messages = readMessages();
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar mensagens.' });
  }
});

module.exports = router;
