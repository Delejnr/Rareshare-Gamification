import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import gamificationRoutes from "./routes/gamification";


dotenv.config();


const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN }));


app.use("/api/gamification", gamificationRoutes);


const port = process.env.PORT || 4001;
app.listen(port, () => console.log(`Backend running on port ${port}`));