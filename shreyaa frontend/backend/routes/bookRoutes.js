import express from "express";
import { createBook, getBooks, updateBook, deleteBook } from "../controllers/bookController.js";

const router = express.Router();

router.post("/", createBook);   // Add a new book
router.get("/", getBooks);      // Get all books
router.put("/:id", updateBook); // Update a book
router.delete("/:id", deleteBook); // Delete a book

export default router;
