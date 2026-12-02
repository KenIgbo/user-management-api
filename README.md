# User Management REST API

A simple User Management application built with **Python, Flask, and SQLite**. The application provides a REST API for managing user records, with an HTML, CSS, and JavaScript frontend that allows users to interact with the API through a web browser.

## Features

- **Create User:** Add new users to the database.
- **Retrieve All Users:** Fetch and display all registered users.
- **Retrieve Single User:** Find a specific user using their ID.
- **Update User:** Modify an existing user's information.
- **Delete User:** Remove a user from the database.
- **SQLite Database:** Store user records persistently.
- **Interactive Frontend:** Use HTML, CSS, and JavaScript to interact with the REST API.

## Technologies Used

- **Python** – Backend programming language.
- **Flask** – Python web framework used to build the REST API.
- **SQLite** – Database for storing user information.
- **HTML** – Frontend structure.
- **CSS** – Frontend styling.
- **JavaScript** – Handles API requests and updates the webpage dynamically.

## Project Structure

```text
user-management-api/
│
├── app.py
├── database.db
├── README.md
│
├── templates/
│   ├── index.html
│   ├── login.html
│   └── users.html
│
└── static/
    ├── styles.css
    └── script.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate into the Project Directory

```bash
cd user-management-api
```

### 3. Create a Virtual Environment

```bash
python3 -m venv vir-env
```

### 4. Activate the Virtual Environment

On Linux:

```bash
source vir-env/bin/activate
```

### 5. Install Flask

```bash
pip install Flask
```

### 6. Run the Application

```bash
python3 app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

The application should now be accessible through your browser.

## API Endpoints

The REST API supports the following HTTP methods:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Retrieve all users |
| GET | `/users/<id>` | Retrieve a specific user |
| POST | `/users` | Create a new user |
| PUT | `/users/<id>` | Update an existing user |
| DELETE | `/users/<id>` | Delete a user |

## API Usage Examples

### 1. Retrieve All Users

```http
GET /users
```

Returns all users stored in the database.

### 2. Retrieve a Single User

```http
GET /users/1
```

Returns the user with ID `1`, if that user exists.

### 3. Create a User

```http
POST /users
Content-Type: application/json
```

Request body:

```json
{
    "name": "Diana Spencer",
    "email": "dianaspence373@gmail.com",
    "age": 35,
    "sex": "Female"
}
```

### 4. Update a User

```http
PUT /users/1
Content-Type: application/json
```

Request body:

```json
{
    "name": "John",
    "age": 25
}
```

### 5. Delete a User

```http
DELETE /users/1
```

Deletes the user with ID `1`, if the user exists.

## Frontend Functionality

The application provides a simple user interface that allows users to:

- Add new users.
- View all registered users.
- Search for a user using their ID.
- Update existing user information.
- Delete users.

JavaScript uses the Fetch API to communicate with the Flask REST API. The backend processes requests and interacts with the SQLite database.

## Learning Objectives

This project demonstrates practical knowledge of:

- Building REST APIs with Flask.
- Understanding HTTP methods and status codes.
- Handling JSON request and response data.
- Implementing CRUD operations.
- Connecting Python applications to SQLite.
- Using JavaScript Fetch API to communicate with a backend.
- Separating frontend and backend responsibilities.