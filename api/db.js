import mongoose from "mongoose";
import { Console } from "node:console";

let conn = null;

export async function connectDB(){
   if(conn) return conn;
   conn = await mongoose.connect(proccess.env.MONGO_URI)
   console.log("Mongo db connected");
   return conn;
}

const UserSchema = new mongoose.Schema({
    name: String,
    createdAt: { type: Date, default: Date.now },
})
const ChatSchema = new mongoose.Schema({
    channel: String,
    name: String,
    createdAt: { type: Date, default: Date.now },
})
const MessageSchema = new mongoose.Schema({
    message: String,
    createdAt: { type: Date, default: Date.now },
    userId: { type: mongoose.Schema.Types.ObjectId, ref:"User", required: true},
    chatId: { type: mongoose.Schema.Types.ObjectId, ref:"Chat", required: true}
})

export const User = mongoose.model.User || mongoose.model("User",UserSchema)
export const Chat = mongoose.model.Chat || mongoose.model("Chat",ChatSchema)
export const Message = mongoose.model.Message || mongoose.model("Message",MessageSchema)