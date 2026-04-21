import express  from "express";
import { getMessage, sendMessage } from "../controllers/messageControllers.js";


const messageRoute = express.Router();

messageRoute.post('/sendMessage',sendMessage)
messageRoute.get('/getMessage',getMessage)


export default messageRoute;
