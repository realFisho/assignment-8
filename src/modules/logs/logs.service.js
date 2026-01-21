// logs.service.js
import { LogsModel } from "../../DB/models/index.js";
export const insertLog = async (data) => await LogsModel.insertOne(data);
