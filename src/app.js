import express from "express";
import rawRoutes from "./routes/rawData.routes.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 8000;

const app = express();
app.use(express.json());

app.use("/api/raw-data", rawRoutes);

app.listen(PORT, () => console.log(`Server running di ${PORT}`));
