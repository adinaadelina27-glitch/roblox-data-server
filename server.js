const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

let usersDB = {}; 

io.on('connection', (socket) => {
  // Logare și Înregistrare
  socket.on('registerOrLogin', (data) => {
    if (!usersDB[data.name]) {
      usersDB[data.name] = data.password; // Creează cont
      socket.emit('loginSuccess', { user: data.name });
    } else if (usersDB[data.name] === data.password) {
      socket.emit('loginSuccess', { user: data.name }); // Se loghează
    } else {
      socket.emit('loginError', "Parolă greșită!");
    }
  });

  // Chat Global
  socket.on('chatMessage', (data) => {
    io.emit('receiveChatMessage', data); 
  });
});

server.listen(10000, () => console.log("Server Date pornit!"));
