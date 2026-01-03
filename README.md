# Person Management Application

A full-stack CRUD application built with Angular (frontend) and Node.js/Express/MongoDB (backend).

## Project Structure

```
TheRightDoctor/
├── backend/          # Node.js + Express + MongoDB REST API
│   ├── models/       # Mongoose models
│   ├── routes/       # Express routes
│   ├── index.js      # Main server file
│   └── .env          # Environment variables
│
└── person-app/       # Angular SPA
    └── src/
        └── app/
            ├── components/   # Angular components
            ├── models/       # TypeScript interfaces
            └── services/     # Angular services
```

## Backend Setup (Node.js + Express + MongoDB)

### 1. Configure MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster
3. Create a database user with read/write permissions
4. Get your connection string and update the `.env` file:

```env
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/persondb?retryWrites=true&w=majority
```

### 2. Install Dependencies and Start Server

```bash
cd backend
npm install
npm start
```

The server will run on `http://localhost:3000`

### API Endpoints

| Method | Endpoint      | Description          |
|--------|---------------|----------------------|
| GET    | /person       | Get all people       |
| GET    | /person/:id   | Get a single person  |
| POST   | /person       | Create a new person  |
| PUT    | /person/:id   | Update a person      |
| DELETE | /person/:id   | Delete a person      |

### Person Schema

```json
{
  "name": "String (required)",
  "age": "Number (required)",
  "gender": "String (required) - Male/Female/Other",
  "mobileNumber": "String (required)"
}
```

## Frontend Setup (Angular)

### 1. Install Dependencies

```bash
cd person-app
npm install
```

### 2. Start Development Server

```bash
ng serve
```

The application will run on `http://localhost:4200`

## Features

- **List View**: Display all people in a table format
- **Add Person**: Form to create a new person
- **Edit Person**: Form to update existing person details
- **Delete Person**: Remove a person from the database

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose ODM
- CORS

### Frontend
- Angular 19
- TypeScript
- Angular Router
- HttpClient
- Reactive Forms

## Running Both Services

1. Start the backend server first:
```bash
cd backend
npm start
```

2. In a new terminal, start the Angular app:
```bash
cd person-app
ng serve
```

3. Open your browser and navigate to `http://localhost:4200`

## License

ISC
