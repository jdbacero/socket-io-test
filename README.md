# Socket.IO Chat Server

A simple real-time chat server built with Node.js, Express, and Socket.IO.

For fun project only. Trying to explore basic capabilities of Socket.IO from scratch.

## Features

- Real-time messaging between connected users
- User join/leave notifications
- Typing indicators
- HTML entity encoding for security
- CORS enabled for development

## Installation

1. Clone the repository
2. Navigate to the socketio directory
3. Install dependencies:
   ```bash
   npm install
   ```
   or if using Bun:
   ```bash
   bun install
   ```

## Usage

Start the server:
```bash
npm start
```

The server will run on `http://localhost:3001`

## Dependencies

- Express 4.x
- Socket.IO 4.8.1
- he (HTML entity encoder)

## Events

### Client → Server
- `join_chat` - User joins the chat with username
- `send_message` - Send a message to other users
- `typing_start` - User starts typing
- `typing_stop` - User stops typing

### Server → Client
- `user_joined` - Notify when a user joins
- `receive_message` - Receive messages from other users
- `user_typing` - Show typing indicators
- `user_left` - Notify when a user leaves

## Author

Jorex Bacero

## License

MIT
