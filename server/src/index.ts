import express, { type Express, type Request, type Response } from "express";
import cors, { type CorsOptions } from "cors";
import { redis } from "./db.js";
import dotenv from "dotenv";
import { cache } from "./cache.js";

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
        return res.status(400).json({
            success: false,
            message: "Missing instanceId or subscription",
        });
    }

    // Store the key-value pair to db
    try {
        await redis.set(instanceId, JSON.stringify(subscription));
    } catch (error) {
        console.error("Failed to store subscription in Redis:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to store subscription in Redis",
        });
    }

    // Update the cache
    cache.set(instanceId, true);

    res.json({ success: true, message: "Registration successful" });
});

app.post("/api/status/:instanceId", async (req: Request, res: Response) => {
    const { instanceId } = req.params;
    if (!instanceId) {
        return res
            .status(400)
            .json({ success: false, message: "Missing instanceId" });
    }

    // Check the cache first
    if (cache.has(instanceId as string)) {
        console.log("Server: Checking cache for instanceId:", instanceId);
        return res.json({ success: true, connected: true });
    } else {
        // Check the redis database
        console.log("Server: Checking redis for instanceId:", instanceId);
        try {
            const subscription = await redis.get(instanceId as string);
            if (subscription) {
                cache.set(instanceId as string, true);
                return res.json({ success: true, connected: true });
            } else {
                return res.json({ success: true, connected: false });
            }
        } catch (error) {
            console.error("Failed to check subscription in Redis:", error);
            return res.status(500).json({
                success: false,
                message: "Failed to check subscription in Redis",
            });
        }
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
