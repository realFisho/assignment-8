// collection.controller.js
import { Router } from "express";
import * as service from "./collection.service.js";
const router = Router();

router.post("/books", async (req,res) => {
  await service.createBooks();
  res.json({ message: "Books collection created" });
});

router.post("/authors", async (req,res) => {
  await service.createAuthors();
  res.json({ message: "Authors collection created" });
});

router.post("/logs/capped", async (req,res) => {
  await service.createLogs();
  res.json({ message: "Logs capped collection created" });
});

router.post("/books/index", async (req,res) => {
  await service.createIndex();
  res.json({ message: "Index created" });
});

export default router;
