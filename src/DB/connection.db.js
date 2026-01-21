import { MongoClient } from "mongodb";
import { DB_URI } from "../../config/config.service.js";
const client = new MongoClient(DB_URI)

export const connectDB= async()=>{
    try{
        await client.connect();
        console.log("DB connected");
        
    } catch(error){
       console.log("failed to connect to DB");
       
    }
}

export const db=client.db("assignment8")