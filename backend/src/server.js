import app from "./app.js";
import dotenv from "dotenv";
import initDb from "./config/initDb.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

console.log("DB URL: ", process.env.DATABASE_URL)
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
