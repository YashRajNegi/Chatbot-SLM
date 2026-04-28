import express from "express";
import dotenv from "dotenv";
import { generate } from "./chatBot.js";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello from ChatGPPO !");
});

app.post("/chat", async (req, res) => {
  const { message, threadId } = req.body;

  if(!message || !threadId) {
    return res.status(400).json({ error: "Message and threadId are required" });
  }

  console.log(message);

  const response = await generate(message, threadId);

  res.json({ message: response });
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
