import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import { redis } from "./db.js";
import dotenv from "dotenv";
import { cache } from "./cache.js";
import * as webpush from "web-push";

const app: Express = express();
const PORT = process.env.PORT || 8000;

dotenv.config();

type CacheDetails = {
    connected: boolean;
    browserName?: string;
    osName?: string;
};

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
    res.send("AirTab Server is running");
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

app.post("/api/send", async (req: Request, res: Response) => {
    webpush.setVapidDetails(
        "mailto:jay.sanjay.karia@gmail.com",
        process.env.VAPID_PUBLIC_KEY as string,
        process.env.VAPID_PRIVATE_KEY as string,
    );

    const subscription = {
        endpoint:
            "https://updates.push.services.mozilla.com/wpush/v2/gAAAAABrJNDEikpnP4YpXPsFSTfNR8DvtgxSkbbW5UhTlmCMumnQ95ICQUYmke9NRCugR2_SwJTqH24a8CTj8F5mHEpur-HEzx0Ym49Jg6Hq7JAZhIVIPCLO2yc0ro84g5qbw6I2qfYvOPOhEzIMv7-AoZSpDeZTJ0uO53KUCmtMpt2UI85uFwQ",
        expirationTime: null,
        keys: {
            auth: "Yo26FBBI65jqJDL70d6IHQ",
            p256dh: "BJLM7iTO4gHQGUg-hJso_T2ir3lMyt_G6jMk-xx_XxTtiCDE2nYMVOnmPmP3rBDBw9SZpxvp8xrRCq7M9Veda-Q",
        },
    };

    webpush.sendNotification(
        subscription,
        JSON.stringify({
            title: "Test Notification",
            body: "This is a test notification from AirTab server.",
        }),
    );

    return res.json({ success: true, message: "Notification sent" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
