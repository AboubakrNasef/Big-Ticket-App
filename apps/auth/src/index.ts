import express from "express";
import { json } from "body-parser";

const app = express();
app.use(json());
app.get("/health", (req, res) => {
  res.send("Health check passed!");
});

app.listen(3003, () => {
  console.log("Listening on port 3003!");
});
