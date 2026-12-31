import express from "express";
import cors from "cors";

import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/notFound.js";
import healthRoutes from "./modules/health/health.routes.js";
import usersRoutes from "./modules/users/users.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/users", usersRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
