import pkg from "pg";
import { configDotenv } from "dotenv";
configDotenv();
const {Pool} = pkg;

console.log("DATABSE URL:", process.env.DATABASE_URL);
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});
console.log("DATABSE type URL:", typeof process.env.DATABASE_URL);

export default pool;