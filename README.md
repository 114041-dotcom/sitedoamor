# Chat Privado Romântico 💖

Aplicação web de chat privado em tempo real, exclusiva para duas pessoas (você e sua namorada), com foco em segurança, privacidade e design romântico.

## Tecnologias Utilizadas
- Node.js + Express (MVC)
- Socket.io
- MongoDB
- Autenticação segura (JWT em cookie HTTP-only)
- Senhas criptografadas com bcrypt
- HTTPS (pronto para produção)
- HTML, CSS, JavaScript (frontend responsivo)
- Emojis, status online/digitando, horários das mensagens

## Instalação e Execução

1. **Clone o repositório e acesse a pasta:**
   ```
   git clone <url-do-repo>
   cd chat-romantico
   ```
2. **Instale as dependências:**
   ```
   npm install
   ```
3. **Configure o banco de dados:**
   - Instale e rode o MongoDB localmente (ou use Atlas).
   - Edite o arquivo `.env` com sua string de conexão e segredo JWT.

4. **(Opcional) Ative HTTPS local:**
   - Gere certificados autoassinados e coloque em `/cert/key.pem` e `/cert/cert.pem`.
   - Altere `HTTPS=true` no `.env`.

5. **Inicie o servidor:**
   ```
   npm start
   ```
6. **Acesse no navegador:**
   - http://localhost:3000 (ou https://localhost:3000 se HTTPS ativado)

## Funcionalidades
- Cadastro restrito a dois usuários (nome, e-mail, senha)
- Login seguro
- Chat em tempo real (mensagens, emojis, horários)
- Status online e digitando
- Proteção de rotas e autenticação
- Design romântico, moderno e responsivo

## Estrutura de Pastas
```
public/         # Frontend (HTML, CSS, JS)
src/            # Código do back-end (MVC)
cert/           # Certificados HTTPS (opcional)
.env            # Configurações de ambiente
server.js       # Inicialização do servidor
```

## Dependências Principais
- express
- socket.io
- mongoose
- bcrypt
- jsonwebtoken
- cookie-parser
- dotenv

---

Dúvidas? Só perguntar! 💖
