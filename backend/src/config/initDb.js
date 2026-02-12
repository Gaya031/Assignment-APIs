import pool from "./db.js";

const initDb = async () => {
    try{
        await pool.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(100) NOT NULL,
                email VARCHAR(150) NOT NULL UNIQUE,
                password TEXT NOT NULL,
                role VARCHAR(20) DEFAULT 'user',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        await pool.query(`
                CREATE TABLE IF NOT EXISTS tasks(
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                title VARCHAR(200) NOT NULL,
                description TEXT,
                user_id UUID REFERENCES users(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            `);
        console.log("Database intitalized");
    }catch(err){
        console.error("DB init error", err);
        process.exit(1);
    }
};

export default initDb;