import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import mongoose from 'mongoose';

// Import your routes
import chatRoutes from './Routes/chat.js';

// --- Server Setup ---
const app = express();
app.use(cors());
app.use(express.json()); // This lets your server read JSON from the frontend

// --- API Routes ---
// This tells the server to use all the routes from chat.js
// All your routes (like /chat, /thread) will now be prefixed with /api
app.use('/api', chatRoutes);


// --- Database and Server Connection ---
const PORT = process.env.PORT || 5000;

// Make sure your .env file has a MONGO_URI
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    // Only start the server if the database connects
    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
  });