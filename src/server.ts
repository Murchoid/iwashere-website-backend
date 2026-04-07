import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import router from "./routes/stats";
import { connectDB } from "./controllers/iwashere-info";
import { initializeScheduler } from "./scheduler";

dotenv.config();

const app = express();

app.use(cors({
    origin: '*'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

async function startServer() {
  await connectDB();
  await initializeScheduler();
  app.listen(4000, () => {
    console.log("App listening on port 4000");
  });
}


startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});