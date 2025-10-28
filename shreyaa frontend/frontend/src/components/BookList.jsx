import React, { useEffect, useState } from "react";
import api from "../api";
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Button,
  Stack,
} from "@mui/material";
import AddBookForm from "./AddBookForm";
import EditBookModal from "./EditBookModal";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book? 😢")) {
      try {
        await api.delete(`/books/${id}`);
        fetchBooks();
      } catch (err) {
        console.error("Error deleting book:", err);
        alert("Failed to delete book 😭");
      }
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

 return (
  <div
    style={{
      height: "100vh",
      width: "100vw",
      background: "linear-gradient(135deg, #1a0933, #2b1846)",
      color: "#f5e6c5",
      fontFamily: "'Cinzel Decorative', cursive",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden", // prevents scrolling
      padding: "20px",
      boxSizing: "border-box",
    }}
  >
    <Typography
      variant="h3"
      gutterBottom
      align="center"
      sx={{
        fontFamily: "'Cinzel Decorative', cursive",
        color: "#d4af37",
        textShadow: "2px 2px 5px #000",
      }}
    >
      📚 Book Inventory
    </Typography>

    {/* Container holding Add and List side-by-side */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "40px",
        width: "100%",
        maxWidth: "1200px",
      }}
    >
      {/* Add Book Form */}
      <div style={{ flex: "1", maxWidth: "400px" }}>
        <AddBookForm onBookAdded={fetchBooks} />
      </div>

      {/* Book List */}
      <Card
        sx={{
          flex: "2",
          maxHeight: "80vh",
          overflowY: "auto",
          background: "rgba(255, 255, 255, 0.1)",
          border: "1px solid #d4af37",
          color: "#f5e6c5",
          boxShadow: "0 0 15px rgba(212, 175, 55, 0.3)",
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              color: "#f8d568",
              fontFamily: "'Cinzel Decorative', cursive",
            }}
          >
            📖 Book List
          </Typography>
          <List>
            {books.length > 0 ? (
              books.map((book) => (
                <ListItem
                  key={book._id}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div>
                    <b style={{ color: "#f8d568" }}>{book.title}</b> —{" "}
                    <i>{book.author}</i> (${book.price})
                  </div>
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{
                        color: "#d4af37",
                        borderColor: "#d4af37",
                        "&:hover": { backgroundColor: "#d4af3733" },
                      }}
                      onClick={() => setEditBook(book)}
                    >
                      ✏️ Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(book._id)}
                    >
                      ❌ Delete
                    </Button>
                  </Stack>
                </ListItem>
              ))
            ) : (
              <Typography align="center" sx={{ mt: 3 }}>
                No books yet 🥺 Try adding one!
              </Typography>
            )}
          </List>
        </CardContent>
      </Card>
    </div>

    {editBook && (
      <EditBookModal
        book={editBook}
        onClose={() => setEditBook(null)}
        onUpdated={fetchBooks}
      />
    )}
  </div>
);

};

export default BookList;


