import React, { useState } from "react";
import api from "../api";
import { TextField, Button, Card, CardContent, Typography } from "@mui/material";

const AddBookForm = ({ onBookAdded }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/books", {
        ...book,
        price: parseFloat(book.price),
      });
      setBook({ title: "", author: "", genre: "", price: "" });
      onBookAdded(); // refresh book list
    } catch (err) {
      console.error("Error adding book:", err);
      alert("Failed to add book 😭");
    }
  };

  return (
    <Card sx={{ maxWidth: 400, margin: "20px auto", padding: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          ➕ Add a New Book
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Title"
            name="title"
            value={book.title}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Author"
            name="author"
            value={book.author}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Genre"
            name="genre"
            value={book.genre}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Price"
            name="price"
            type="number"
            value={book.price}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
          >
            Add Book
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddBookForm;
