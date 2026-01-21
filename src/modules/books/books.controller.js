// books.controller.js
import { Router } from "express";
import * as service from "./books.service.js";
const router = Router();

router.post("/", async (req,res)=> res.json(await service.insertBook(req.body)));
router.post("/batch", async (req,res)=> res.json(await service.insertBooksBatch(req.body)));
router.patch("/Future", async (req,res)=> res.json(await service.updateFutureBook()));
router.get("/title", async (req,res)=> res.json(await service.findByTitle(req.query.title)));
router.get("/year", async (req,res)=> res.json(await service.findByYearRange(Number(req.query.from), Number(req.query.to))));
router.get("/genre", async (req,res)=> res.json(await service.findByGenre(req.query.genre)));
router.get("/skip-limit", async (req,res)=> res.json(await service.skipLimit()));
router.get("/year-integer", async (req,res)=> res.json(await service.yearIsInteger()));
router.get("/exclude-genres", async (req,res)=> res.json(await service.excludeGenres()));
router.delete("/before-year", async (req,res)=> res.json(await service.deleteBeforeYear(Number(req.query.year))));
router.get("/aggregate1", async (req,res)=> res.json(await service.aggregate1()));
router.get("/aggregate2", async (req,res)=> res.json(await service.aggregate2()));
router.get("/aggregate3", async (req,res)=> res.json(await service.aggregate3()));
router.get("/aggregate4", async (req,res)=> res.json(await service.aggregate4()));

export default router;
