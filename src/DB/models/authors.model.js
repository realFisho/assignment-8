import { db } from "../connection.db.js";

// Implicit collection, just insert directly
export const AuthorsModel = db.collection("authors");
