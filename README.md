# Book API

A RESTful API for managing books built with Node.js, Express.js, and Sequelize ORM with MySQL database.

## Features

-   Create, read, update, and delete books
-   Input validation
-   RESTful API endpoints
-   MySQL database integration with Sequelize ORM
-   Database migrations and seeding support

## Prerequisites

Before running this project, make sure you have the following installed:

-   [Node.js](https://nodejs.org/) (version 14 or higher)
-   [MySQL](https://www.mysql.com/) (version 5.7 or higher)
-   [npm](https://www.npmjs.com/) (comes with Node.js)

## Installation

1. **Clone the repository**

    ```bash
    git clone <repository-url>
    cd book_api
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Database Setup**

    Make sure MySQL is running on your system, then:

    - Create the database:

        ```bash
        npx sequelize-cli db:create
        ```

    - Run migrations to create tables:

        ```bash
        npx sequelize-cli db:migrate
        ```

    - (Optional) Run seeders to populate initial data:
        ```bash
        npx sequelize-cli db:seed:all
        ```

## Configuration

The database configuration is located in `config/config.json`. Update the settings according to your MySQL setup:

```json
{
    "development": {
        "username": "root",
        "password": "your_password",
        "database": "book_manager",
        "host": "127.0.0.1",
        "dialect": "mysql"
    }
}
```

## Running the Application

Start the server:

```bash
node app.js
```

The server will start on port 3000. You should see the message:

```
running on port3000
```

You can verify the server is running by visiting `http://localhost:3000` in your browser.

## API Endpoints

### Base URL

```
http://localhost:3000
```

### Endpoints

| Method | Endpoint     | Description                         |
| ------ | ------------ | ----------------------------------- |
| GET    | `/`          | Server status check                 |
| GET    | `/books`     | Get all books                       |
| GET    | `/books/:id` | Get a specific book by ID           |
| POST   | `/books`     | Create a new book                   |
| PUT    | `/books/:id` | Update a book (full update)         |
| PATCH  | `/books/:id` | Update book author (partial update) |
| DELETE | `/books/:id` | Delete a book                       |

### Request/Response Examples

#### GET /books

**Response:**

```json
[
    {
        "id": 1,
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "year": 1925,
        "createdAt": "2025-08-26T07:42:43.000Z",
        "updatedAt": "2025-08-26T07:42:43.000Z"
    }
]
```

#### POST /books

**Request Body:**

```json
{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "year": 1925
}
```

**Response:**

```json
{
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "year": 1925,
    "createdAt": "2025-08-26T07:42:43.000Z",
    "updatedAt": "2025-08-26T07:42:43.000Z"
}
```

#### PUT /books/:id

**Request Body:**

```json
{
    "title": "Updated Title",
    "author": "Updated Author",
    "year": 2025
}
```

#### PATCH /books/:id

**Request Body:**

```json
{
    "author": "New Author Name"
}
```

## Project Structure

```
book_api/
├── app.js              # Main application file
├── package.json        # Project dependencies and scripts
├── config/
│   └── config.json     # Database configuration
├── controllers/
│   └── controller.js   # API route handlers
├── models/
│   ├── index.js        # Sequelize initialization
│   └── book.js         # Book model definition
├── migrations/         # Database migration files
└── seeders/           # Database seeder files
```

## Validation Rules

The Book model includes the following validation rules:

-   **title**: Required, cannot be empty
-   **author**: Required, cannot be empty
-   **year**: Required, must be an integer

## Database Schema

### Books Table

| Column    | Type     | Constraints                 |
| --------- | -------- | --------------------------- |
| id        | INTEGER  | Primary Key, Auto Increment |
| title     | STRING   | NOT NULL                    |
| author    | STRING   | NOT NULL                    |
| year      | INTEGER  | NOT NULL                    |
| createdAt | DATETIME | NOT NULL                    |
| updatedAt | DATETIME | NOT NULL                    |

## Testing the API

You can test the API using tools like:

-   [Postman](https://www.postman.com/)
-   [cURL](https://curl.se/)
-   [Insomnia](https://insomnia.rest/)

### Example cURL commands:

```bash
# Get all books
curl -X GET http://localhost:3000/books

# Create a new book
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","year":1949}'

# Get a specific book
curl -X GET http://localhost:3000/books/1

# Update a book
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Animal Farm","author":"George Orwell","year":1945}'

# Update book author only
curl -X PATCH http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"author":"George Orwell (Updated)"}'

# Delete a book
curl -X DELETE http://localhost:3000/books/1
```

## Troubleshooting

### Common Issues

1. **Database connection error**

    - Ensure MySQL is running
    - Check database credentials in `config/config.json`
    - Verify the database exists

2. **Port already in use**

    - Change the port number in `app.js`
    - Or kill the process using port 3000:
        ```bash
        lsof -ti:3000 | xargs kill
        ```

3. **Migration errors**
    - Make sure the database exists before running migrations
    - Check if you have proper MySQL permissions

## Technologies Used

-   **Node.js** - JavaScript runtime
-   **Express.js** - Web framework
-   **Sequelize** - ORM for MySQL
-   **MySQL** - Database
-   **Sequelize CLI** - Command line interface for Sequelize

## License

This project is licensed under the ISC License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request
