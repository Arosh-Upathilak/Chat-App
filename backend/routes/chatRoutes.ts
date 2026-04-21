import express from 'express';
import { getRequest, sendRequest,acceptRequest, getChat } from '../controllers/chatControllers.js';

const chatRoute = express.Router();

chatRoute.post("/sendRequest",sendRequest)
chatRoute.post("/acceptrequest",acceptRequest)
chatRoute.get("/chatUser/:userId",getChat)
chatRoute.get("/:userId",getRequest)


export default chatRoute;