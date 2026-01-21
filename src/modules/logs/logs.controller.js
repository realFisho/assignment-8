// logs.controller.js
import { Router } from "express";
import { insertLog } from "./logs.service.js";
const router = Router();
router.post("/", async (req,res)=> res.json(await insertLog(req.body)));
export default router;
