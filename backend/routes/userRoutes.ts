import express from "express";
import { login, register, getUser,getAllUsers } from "../controllers/userControllers.js";
const userRouter = express.Router();

userRouter.post("/login", login);
userRouter.post("/register", register);
userRouter.get("/getUsers",getAllUsers);
userRouter.get("/:userId",getUser);

export default userRouter;
