import express from "express";
import cors from "cors";
import taskRoutes from "./modules/tasks/task.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js"
import { errorHandler } from "./middlewares/error.middleare.js";
const app = express();

app.use(cors());
app.use(express.json());

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check
 *     tags: [System]
 *     responses:
 *       200:
 *         description: API is running
 */
app.get("/health", (req, res) => {
    res.json({status: "OK"});
})

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(errorHandler)

export default app;