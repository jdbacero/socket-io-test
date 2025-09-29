// 1. Import required modules
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const he = require('he'); 

// 2. Initialize Express and the HTTP server
const app = express();
const server = http.createServer(app);

// 3. Attach Socket.IO to the server with CORS settings
const io = new Server(server, {
  cors: {
    origin: "*", // IMPORTANT: For development only, allow any origin
    methods: ["GET", "POST"]
  }
});

// 4. Listen for new connections
io.on('connection', (socket) => {
  console.log('🔌 A user connected:', socket.id);

  // Handle user joining
  socket.on('join_chat', (username) => {
    console.log(`👤 ${username} joined the chat`);
    socket.username = username;

    // Broadcast to all other users that someone joined
    socket.broadcast.emit('user_joined', {
      username: username,
      message: `${username} joined the chat`,
      timestamp: new Date().toLocaleTimeString()
    });
  });

  // Handle incoming messages
  socket.on('send_message', (data) => {
    console.log(`💬 ${socket.username || 'Anonymous'}: ${data.message}`);

    // Broadcast the message to all OTHER connected clients (excluding sender)
    socket.broadcast.emit('receive_message', {
      username: he.encode(socket.username) || 'Anonymous',
      message: he.encode(data.message),
      timestamp: new Date().toLocaleTimeString(),
      socketId: socket.id
    });
  });

  // Handle typing indicators
  socket.on('typing_start', () => {
    socket.broadcast.emit('user_typing', {
      username: he.encode(socket.username) || 'Anonymous',
      isTyping: true
    });
  });

  socket.on('typing_stop', () => {
    socket.broadcast.emit('user_typing', {
      username: he.encode(socket.username) || 'Anonymous',
      isTyping: false
    });
  });

  // Listen for disconnections
  socket.on('disconnect', () => {
    console.log(`🔥 ${socket.username || 'A user'} disconnected`);

    // Notify others that user left
    socket.broadcast.emit('user_left', {
      username: he.encode(socket.username) || 'Anonymous',
      message: `${socket.username || 'A user'} left the chat`,
      timestamp: new Date().toLocaleTimeString()
    });
  });
});

// 5. Define the port and start listening
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});