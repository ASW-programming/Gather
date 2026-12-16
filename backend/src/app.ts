import express from "express";
import helloRoutes from "./routes/helloRoute";

const app = express();

app.use(express.json());

export default app;
