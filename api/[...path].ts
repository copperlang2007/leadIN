// Vercel's native ESM loader does not resolve the repository's extensionless
// TypeScript imports. The deployment build produces this CommonJS bundle first,
// and the Node Function loads it using Node's CJS interoperability.
import serverBundle from "../dist/index.cjs";

const { app, appReady } = serverBundle as {
  app: (req: any, res: any) => unknown;
  appReady: Promise<void>;
};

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
