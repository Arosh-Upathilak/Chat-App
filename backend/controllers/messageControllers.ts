import prisma from "../utils/prisma.js";
import "dotenv/config";
import type { Request, Response } from "express";
import { userSocketMap } from "../socket/socket.js";
import { io } from "../index.js";

const sendMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { senderId, receiverId, message } = req.body;

    const newMessage = await prisma.message.create({
      data: {
        senderId: senderId,
        receiverId: receiverId,
        message: message,
      },
    });

    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      console.log("emitting receiveMessage event to the receiver", receiverId);
      io.to(receiverSocketId).emit("newMessage", newMessage);
    } else {
      console.log("Receiver socket ID not found");
    }
    res.status(201).json({
      success: true,
      newMessage,
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Send Message failed",
    });
  }
};

const getMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const senderId = req.query.senderId as string;
    const receiverId = req.query.receiverId as string;
    const messages = await prisma.message.findMany({
      where: {
        OR: [
          {
            senderId: senderId,
            receiverId: receiverId,
          },
          {
            senderId: receiverId,
            receiverId: senderId,
          },
        ],
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    res.status(200).json({
      success: true,
      message: "Message getting successfully",
      messages
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Message getting failed",
    });
  }
};

export { sendMessage, getMessage };
