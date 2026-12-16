import express, { type Express, type Request, type Response } from "express";
import cors, { type CorsOptions } from "cors";
import { redis } from "./db.js";
import dotenv from "dotenv";

const app: Express = express();
const PORT = process.env.PORT || 8000;

dotenv.config();

// CORS
const corsOptions: CorsOptions = {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
    credentials: true,
    optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.send("AirTab Server is running");
});

app.post("/api/register", async (req: Request, res: Response) => {
    // Check for instanceId and subscription object
    const { instanceId, subscription } = req.body;
    if (!instanceId || !subscription) {
        return res
            .status(400)
            .json({
                success: false,
                message: "Missing instanceId or subscription",
            });
    }

    // Store the key-value pair to db
    try {
        await redis.set(instanceId, JSON.stringify(subscription));
    } catch (error) {
        console.error("Failed to store subscription in Redis:", error);
        return res
            .status(500)
            .json({
                success: false,
                message: "Failed to store subscription in Redis",
            });
    }

    res.json({ success: true, message: "Registration successful" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
