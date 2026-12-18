import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import { redis } from "./db.js";
import dotenv from "dotenv";
import { cache } from "./cache.js";
import * as webpush from "web-push";

const app: Express = express();
const PORT = process.env.PORT || 8000;

const origins = (process.env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

console.log(origins)

app.use(
    cors({
        origin: origins,
    }),
);

dotenv.config();

type CacheDetails = {
    connected: boolean;
    browserName?: string;
    osName?: string;
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
    res.send("Server is running");
});

app.post("/api/register", async (req: Request, res: Response) => {
    // Check for instanceId and subscription object
    const { instanceId, subscription, browserName, osName } = req.body;
    if (!instanceId || !subscription) {
        return res.status(400).json({
            success: false,
            message: "Missing instanceId or subscription",
        });
    }

    // Store the key-value pair to db
    const details = {
        subscription,
        browserName,
        osName,
    };
    try {
        await redis.set(instanceId, JSON.stringify(details));
        res.json({ success: true, message: "Registration successful" });
    } catch (error) {
        console.error("Failed to store subscription in Redis:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to store subscription in Redis",
        });
    }

    // Update the cache
    const cacheDetails = {
        connected: true,
        browserName,
        osName,
    };
    cache.set(instanceId, cacheDetails);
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
        const cacheData = cache.get(instanceId as string) as CacheDetails;
        return res.json({
            success: true,
            connected: true,
            browserName: cacheData?.browserName,
            osName: cacheData?.osName,
        });
    } else {
        console.log("Server: Checking Redis for instanceId:", instanceId);
        try {
            const data: any = await redis.get(instanceId as string);
            if (data) {
                // Update the cache
                const cacheDetails = {
                    connected: true,
                    browserName: data.browserName,
                    osName: data.osName,
                };
                cache.set(instanceId as string, cacheDetails);
                return res.json({
                    success: true,
                    connected: true,
                    browserName: data.browserName,
                    osName: data.osName,
                });
            } else {
                return res.json({ success: true, connected: false });
            }
        } catch (error) {
            console.error("Failed to retrieve subscription from Redis:", error);
            return res.status(500).json({
                success: false,
                message: "Failed to retrieve subscription from Redis",
            });
        }
    }
});

app.post("/api/unregister/:instanceId", async (req: Request, res: Response) => {
    const { instanceId } = req.params;
    if (!instanceId) {
        return res
            .status(400)
            .json({ success: false, message: "Missing instanceId" });
    }

    try {
        await redis.del(instanceId as string);
        // Remove from cache
        cache.del(instanceId as string);
        return res.json({
            success: true,
            message: "Un-registration successful",
        });
    } catch (error) {
        console.error("Failed to remove subscription from Redis:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to remove subscription from Redis",
        });
    }
});

app.post("/api/register-link", async (req: Request, res: Response) => {
    const { magicLink } = req.body;
    if (!magicLink) {
        return res.status(400).json({
            success: false,
            message: "Missing magicLink",
        });
    }

    try {
        await redis.set(magicLink, JSON.stringify({ expired: false }), {
            ex: 60 * 5,
        });
        res.json({
            success: true,
            message: "Magic link registered successfully",
        });
    } catch (error) {
        console.error("Failed to store magic link in Redis:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to store magic link in Redis",
        });
    }
});

app.post("/api/check-link", async (req: Request, res: Response) => {
    const { magicLink } = req.body;
    if (!magicLink) {
        return res.status(400).json({
            success: false,
            message: "Missing magicLink",
        });
    }

    try {
        const data: any = await redis.get(magicLink);
        if (data) {
            return res.json({
                success: true,
                expired: data.expired,
            });
        } else {
            return res.json({
                success: true,
                expired: true,
            });
        }
    } catch (error) {
        console.error("Failed to retrieve magic link from Redis:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve magic link from Redis",
        });
    }
});

app.post("/api/send/:instanceId", async (req: Request, res: Response) => {
    const { instanceId } = req.params;
    const { payload } = req.body;

    if (!instanceId) {
        return res
            .status(400)
            .json({ success: false, message: "Missing instanceId" });
    }
    try {
        const data: any = await redis.get(instanceId as string);
        if (data) {
            const subscription = data.subscription;

            webpush.setVapidDetails(
                "mailto:jay.sanjay.karia@gmail.com",
                process.env.VAPID_PUBLIC_KEY as string,
                process.env.VAPID_PRIVATE_KEY as string,
            );

            webpush
                .sendNotification(subscription, JSON.stringify(payload))
                .catch((error) => {
                    console.error("Error sending notification:", error);
                });

            return res.json({
                success: true,
                message: "Notification sent successfully",
            });
        } else {
            return res.status(404).json({
                success: false,
                message: "No subscription found for the given instanceId",
            });
        }
    } catch (error) {
        console.error("Failed to retrieve subscription from Redis:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve subscription from Redis",
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
