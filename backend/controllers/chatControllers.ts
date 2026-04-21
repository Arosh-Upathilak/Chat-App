import "dotenv/config";
import type { Request, Response } from "express";
import prisma from "../utils/prisma.js";
import { Status } from "@prisma/client";

const sendRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { senderId, receiverId, message } = req.body;
    const receiver = await prisma.user.findUnique({
      where: { id: receiverId },
    });
    if (!receiver) {
      res.status(404).json({ success: false, message: "Receiver not found" });
      return;
    }

    await prisma.request.create({
      data: {
        fromId: senderId,
        toId: receiverId,
        message: message,
      },
    });
    res.status(200).json({
      success: true,
      message: "Request sent successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Request sent failed",
    });
  }
};

const getRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.params.userId as string;
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }

    const requests = await prisma.request.findMany({
      where: { toId: userId, status: Status.pending },
      include: {
        from: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
    });

    res.status(200).json({
      success: true,
      message: "Request get successfully",
      requests,
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Get request is failed",
    });
  }
};

const acceptRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, requestId } = req.body;
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }
    const request = await prisma.request.findUnique({
      where: { id: requestId },
    });
    if (!request) {
      res.status(404).json({ success: false, message: "Request" });
      return;
    }
    await prisma.request.update({
      where: { id: requestId },
      data: {
        status: Status.accepted,
      },
    });

    await prisma.user.update({
      where: { id: userId },
      data: {
        friendIds: {
          push: request.fromId,
        },
      },
    });

    await prisma.user.update({
      where: { id: request.fromId },
      data: {
        friendIds: {
          push: userId,
        },
      },
    });
    res.status(200).json({
      success: true,
      message: "Request accepted successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Request accept failed",
    });
  }
};

const getChat = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.params.userId as string;
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }
    const friendIds = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        friendIds: true,
      },
    });

    const friends = await prisma.user.findMany({
      where: {
        id: {
          in: user?.friendIds || [],
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
      },
    });

    res.status(200).json({
      friends,
      success: true,
      message: "Chats getting successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Chat get failed",
    });
  }
};

export { sendRequest, getRequest, acceptRequest, getChat };
