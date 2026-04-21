import express from "express";
import type { Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
import userRouter from "./routes/userRoutes.js";
import chatRoute from "./routes/chatRoutes.js";
import http from "http";
import { Server } from "socket.io";
import { setupSocket } from "./socket/socket.js";
import messageRoute from "./routes/messageRoutes.js";

const port = process.env.PORT || 5000;

const app = express();

const httpServer = http.createServer(app);
export const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

app.use(cors());
app.use(express.json());
setupSocket(io);

app.get("/", (req: Request, res: Response) => {
  res.send("Backend is running");
});

app.use("/api/user", userRouter);
app.use("/api/chat", chatRoute);
app.use("/api/message", messageRoute);

httpServer.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
