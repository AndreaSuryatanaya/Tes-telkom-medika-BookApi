const express = require("express");
const Controller = require("./controllers/controller");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    res.send("server is run");
});

app.get("/books", Controller.getBooks);
app.get("/books/:id", Controller.getBookByID);
app.post("/books", Controller.createBook);
app.put("/books/:id", Controller.updateBook);
app.delete("/books/:id", Controller.deleteBook);
app.patch("/books/:id", Controller.updateAuthor);

app.listen(port, () => {
    console.log("running on port" + port);
});
