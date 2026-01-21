import { db } from "../connection.db.js";

// Capped collection
export const LogsModel = db.collection("logs");
