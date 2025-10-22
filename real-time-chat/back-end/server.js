import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import Message from "./models/Message.js";

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// WebSocket events
io.on("connection", socket => {
  console.log("User connected");

  // Load previous messages
  Message.find().sort({ createdAt: 1 }).then(msgs => {
    socket.emit("load messages", msgs);
  });

  // Receive new messages
  socket.on("chat message", async data => {
    const newMsg = new Message(data);
    await newMsg.save();
    io.emit("chat message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

