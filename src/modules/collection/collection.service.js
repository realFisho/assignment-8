// collection.service.js
import { db } from "../../DB/connection.db.js";

export const createBooks = async () => await db.createCollection("books", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title"],
      properties: { title: { bsonType: "string", minLength: 1 } }
    }
  }
});

export const createAuthors = async () => await db.collection("authors").insertOne({ name: "Author" });

export const createLogs = async () => await db.createCollection("logs", { capped: true, size: 1024*1024 });

export const createIndex = async () => await db.collection("books").createIndex({ title: 1 });
