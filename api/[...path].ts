import { app, appReady } from "../server/index.js";

export default async function handler(req: any, res: any): Promise<void> {
  try {
    await appReady;
    app(req, res);
  } catch {
    if (!res.headersSent) {
      res.status(503).json({ message: "Service unavailable" });
    }
  }
}
