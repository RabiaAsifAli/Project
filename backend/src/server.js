import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 5000;

const start = async () => {
  // Load modules after dotenv so Stripe and DB configs can read env vars.
  const { default: app } = await import("./app.js");
  const { default: connectDB } = await import("./config/db.js");
  const { bootstrapData } = await import("./config/bootstrapData.js");

  await connectDB();
  await bootstrapData();
  const server = app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(
        `Port ${PORT} is already in use. Keep one backend instance running and start frontend in the second terminal.`
      );
      process.exit(0);
    }

    throw error;
  });
};

start().catch((error) => {
  console.error(`Startup failed: ${error.message}`);
  process.exit(1);
});
