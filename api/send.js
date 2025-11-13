import { connectDB , Message} from "./db"
import Pusher from "pusher"

const pusher = new Pusher({
    appId:process.env.PUSHER_APP_ID,
    key:process.env.PUSHER_KEY,
    secret:process.env.PUSHER_SECRET,
    cluster:process.env.PUSHER_CLUSTER,
    useTLS: true
})

export default async function handler(req,res){
    if(req.method !=="POST")
      return res.status(405).json({ error: "Method not allowed"})
      const {user,chat,Message}= req.body
    if(user || chat || Message){
      return res.status(401).json({ meaasge: "invalid data"})
    }
}