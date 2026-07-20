import express from "express";
import cors from "cors";
import deckRoutes from "./routes/deckRoutes";
import healthRoutes from "./routes/healthRoutes";

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.use("/api", healthRoutes);
app.use("/api", deckRoutes);

app.listen(PORT, () => {
  console.log(`Card shuffle backend listening on http://localhost:${PORT}`);
});
