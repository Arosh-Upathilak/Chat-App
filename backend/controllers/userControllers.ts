import "dotenv/config";
import type { Request, Response } from "express";
import prisma from "../utils/prisma.js";
import * as bcrypt from "bcryptjs";
import { sendToken } from "../utils/sendToken.js";

const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
      return;
    }
    const existingUser = (await prisma.user.findFirst({
      where: { email: email },
    })) as UserProps;

    if (!existingUser) {
      res.status(400).json({
        success: false,
        message: "Credentials mismatch",
      });
      return;
    }
    const matchPassword = await bcrypt.compare(password, existingUser.password);
    if (!matchPassword) {
      res.status(400).json({
        success: false,
        message: "Credentials mismatch",
      });
      return;
    }
    const token = await sendToken(existingUser);
    res.status(200).json({
      success: true,
      message: "User login Successfully",
      token,
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Login failed",
    });
  }
};

const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, image } = req.body;
    if (!name || !email || !password) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
      return;
    }
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });
    if (existingUser) {
      res.status(400).json({
        success: false,
        message: "User already exists",
      });
      return;
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = (await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: hashPassword,
        image: image,
      },
    })) as UserProps;
    const token = await sendToken(newUser);
    res.status(201).json({
      success: true,
      message: "User Created Successfully",
      token,
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Register failed",
    });
  }
};

const getUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    if (!userId) {
      res.status(400).json({
        success: false,
        message: "UserId is empty",
      });
      return;
    }
    const existingUser = await prisma.user.findUnique({
      where: { id: userId as string },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        friendIds: true,
        sentRequests: true,
        receivedRequests: true,
        sentMessages: true,
        receivedMessages: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!existingUser) {
      res.status(400).json({
        success: false,
        message: "User not founded",
      });
      return;
    }
    res.status(200).json({
      success: true,
      message: "User founded",
      existingUser,
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "User details is getting failed",
    });
  }
};

const sendRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { sendId, receiverId, message } = req.body;
    const receiver = await prisma.user.findUnique({
      where: { id: receiverId },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        friendIds: true,
        sentRequests: true,
        receivedRequests: true,
        sentMessages: true,
        receivedMessages: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!receiver) {
      res.status(400).json({
        success: false,
        message: "Receiver not founded",
      });
      return;
    }

    await prisma.request.create({
      data:{
        fromId: sendId,
        toId: receiverId,
        message: message
      }
    })

    res.status(200).json({
      success: true,
      message:"Request send successfully"
    })

  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Register failed",
    });
  }
};

const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const getAllUser = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        friendIds: true,
        sentRequests: true,
        receivedRequests: true,
        sentMessages: true,
        receivedMessages: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    res.status(200).json({
      success: true,
      message: "User founded",
      users: getAllUser,
    });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({
      success: false,
      message: "Users details are getting  failed",
    });
  }
};
export { login, register, getUser,getAllUsers };
