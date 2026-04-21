import { Server } from "socket.io";

export const userSocketMap: Record<string, string> = {};

export const setupSocket = (io: Server) => {
  io.on("connection", (socket) => {
    console.log("user is connected", socket.id);

    const userId = socket.handshake.query.userId as string;

    if (userId && userId !== "undefined") {
      userSocketMap[userId] = socket.id;
    }

    console.log("user socket data", userSocketMap);

    socket.on("disconnect", () => {
      console.log("user disconnected", socket.id);
      delete userSocketMap[userId];
    });

    socket.on("sendMessage", ({ senderId, receiverId, message }) => {
      const receiverSocketId = userSocketMap[receiverId];

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receiveMessage", {
          senderId,
          message,
        });
      }
    });
  });
};