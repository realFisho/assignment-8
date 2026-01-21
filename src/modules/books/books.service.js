// books.service.js
import { BooksModel } from "../../DB/models/index.js";

export const insertBook = async (data) => await BooksModel.insertOne(data);
export const insertBooksBatch = async (data) => await BooksModel.insertMany(data);
export const updateFutureBook = async () => await BooksModel.updateOne({ title: "Future" }, { $set: { year: 2022 } });
export const findByTitle = async (title) => await BooksModel.findOne({ title });
export const findByYearRange = async (from, to) => await BooksModel.find({ year: { $gte: from, $lte: to } }).toArray();
export const findByGenre = async (genre) => await BooksModel.find({ genres: genre }).toArray();
export const skipLimit = async () => await BooksModel.find().sort({ year: -1 }).skip(2).limit(3).toArray();
export const yearIsInteger = async () => await BooksModel.find({ year: { $type: "int" } }).toArray();
export const excludeGenres = async () => await BooksModel.find({ genres: { $nin: ["Horror", "Science Fiction"] } }).toArray();
export const deleteBeforeYear = async (year) => await BooksModel.deleteMany({ year: { $lt: year } });
export const aggregate1 = async () => await BooksModel.aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }]).toArray();
export const aggregate2 = async () => await BooksModel.aggregate([{ $match: { year: { $gt: 2000 } } }, { $project: { _id: 0, title: 1, author: 1, year: 1 } }]).toArray();
export const aggregate3 = async () => await BooksModel.aggregate([{ $unwind: "$genres" }]).toArray();
export const aggregate4 = async () => await BooksModel.aggregate([{ $lookup: { from: "logs", localField: "title", foreignField: "title", as: "logs" } }]).toArray();
