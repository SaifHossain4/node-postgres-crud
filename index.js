// index.js
import express from 'express';
import dotenv from 'dotenv';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from './queries.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// middleware to parse JSON body
app.use(express.json());

// simple test route
app.get('/', (req, res) => {
  res.send('API is live');
});

// CRUD routes for users
app.get('/users', getUsers);
app.get('/users/:id', getUserById);
app.post('/users', createUser);
app.put('/users/:id', updateUser);
app.delete('/users/:id', deleteUser);

// start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
