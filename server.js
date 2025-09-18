const express = require("express");  // calling express
const http = require("http");  // calling http since express alone can't handle socket.io server
const { Server } = require("socket.io"); // calling socket.io class component server

const app = express();  // initializing express app
const server = http.createServer(app); // creating http server using express app
const io = new Server(server); // creating socket.io server using http server

// serve static files from "public"
app.use(express.static("public"));

io.on("connection", (socket) => {  // building connection
  console.log("✅ A user connected:", socket.id); // socket.id is a unique id for each connection

  socket.on("chat message", (msg) => {  // listening for chat message from client
    console.log("💬 Message:", msg);  
    io.emit("chat message", msg); // broadcast to all clients
  });

  socket.on("disconnect", () => { // listening for disconnect
    console.log("❌ User disconnected:", socket.id); // socket.id is a unique id for each connection
  });
});

server.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000"); // running server 
});
