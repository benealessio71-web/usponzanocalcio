import express from "express";
import cors from "./config/corsConfig.js";
import routes from "./routes/index.js";
import staticRoutes from "./config/staticRoutes.js";

const app = express();

app.use(cors);
app.use(express.json());
app.use(staticRoutes);
app.use("/api", routes);

export default app;
