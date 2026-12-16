import express, { type Express, type Request, type Response } from "express";
import cors, { type CorsOptions } from "cors";

const app: Express = express();
const PORT = process.env.PORT || 8000;

// CORS
const corsOptions: CorsOptions = {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST"],
    credentials: true,
    optionsSuccessStatus: 204,
};

app.use(cors(corsOptions))

app.get("/", (req: Request, res: Response) => {
    res.send("AirTab Server is running");
});

app.post("/api/register", (req: Request, res: Response) => {
    res.json({ success: true, message: "Registration successful" });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
