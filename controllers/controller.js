const e = require("express");
const { Book } = require("../models");

class Controller {
    static async getBooks(req, res) {
        try {
            const books = await Book.findAll();
            res.json(books);
        } catch (error) {
            console.log(error);
        }
    }

    static async getBookByID(req, res) {
        try {
            const { id } = req.params;
            console.log(id);

            const book = await Book.findByPk(id);
            if (!book) {
                return res.json("data not found").status(400);
            }
            res.json(book);
        } catch (error) {
            console.log(error);
        }
    }

    static async createBook(req, res) {
        try {
            const { title, author, year } = req.body;
            if (!title) {
                return res.json("Title is required");
            }

            if (!author) {
                return res.json("Author is required");
            }

            if (!year) {
                return res.json("Year is required");
            }

            const data = await Book.create({ title, author, year });
            res.json(data);
        } catch (error) {
            console.log(error);
        }
    }

    static async updateBook(req, res) {
        try {
            const { title, author, year } = req.body;
            const { id } = req.params;
            const book = await Book.findByPk(id);
            if (!book) {
                return res.json("data not found").status(400);
            }
            const data = await Book.update(
                { title, author, year },
                {
                    where: {
                        id,
                    },
                }
            );
            res.json("success update data");
        } catch (error) {
            console.log(error);
        }
    }

    static async deleteBook(req, res) {
        try {
            const { id } = req.params;
            const book = await Book.findByPk(id);
            if (!book) {
                return res.json("data not found").status(400);
            }

            await Book.destroy({
                where: {
                    id,
                },
            });
            res.json("success delete id " + id);
        } catch (error) {
            console.log(error);
        }
    }

    static async updateAuthor(req, res) {
        try {
            const { author } = req.body;
            const { id } = req.params;
            const book = await Book.findByPk(id);
            if (!book) {
                return res.json("data not found").status(400);
            }
            const data = await Book.update(
                { author },
                {
                    where: {
                        id,
                    },
                }
            );
            res.json("succes update data");
        } catch (error) {
            console.log(error);
        }
    }
}

module.exports = Controller;
