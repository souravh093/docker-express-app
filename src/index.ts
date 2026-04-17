import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";

const app = express();
const PORT: number = parseInt(process.env.PORT || "3000", 10);

// ── Middleware ───────────────────────────────────────
app.use(express.json());

// ── Types ────────────────────────────────────────────
interface HealthResponse {
  status: string;
  message: string;
  environment: string;
  timestamp: string;
}

interface User {
  id: number;
  name: string;
  role: string;
}

// ── Routes ───────────────────────────────────────────
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "🐳 Hello from Docker + Express + TypeScript!" });
});

app.get("/health", (req: Request, res: Response) => {
  const response: HealthResponse = {
    status: "ok",
    message: "Server is running",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  };
  res.json(response);
});

app.get("/users", (req: Request, res: Response) => {
  const users: User[] = [
    { id: 1, name: "Alice", role: "admin" },
    { id: 2, name: "Bob", role: "developer" },
    { id: 3, name: "Carol", role: "designer" },
  ];
  res.json(users);
});

app.get("/ping", (req: Request, res: Response) => {
  res.json({ pong: true, time: Date.now() });
});

// ── Error Handler ────────────────────────────────────
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// ── Start Server ─────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
});
