import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { config } from 'dotenv';

config(); // Load environment variables from .env

// Async function to establish connection to the database
const connectToDatabase = async () => {
    // Create connection pool using the DATABASE_URL from the .env file
    const pool = mysql.createPool({
        uri: process.env.DATABASE_URL, // Use the connection string from .env
    });

    // Return the Drizzle connection
    return drizzle(pool);
};

// Export the connection
export const db = connectToDatabase();