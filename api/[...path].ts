// The server bundle is built as ESM so ESM-only dependencies remain loadable.
export default async function handler(req: any, res: any): Promise<void> {
  try {
    const bundleModule = "../dist/vercel.js";
    const { app, appReady } = await import(bundleModule);
    await appReady;
    app(req, res);
  } catch (error) {
    console.error(
      "[serverless] runtime initialization failed",
      error instanceof Error ? { name: error.name, message: error.message } : { name: "UnknownError" },
    );
    if (!res.headersSent) {
      res.status(503).json({ message: "Service unavailable" });
    }
  }
}
