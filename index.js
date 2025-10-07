import express from "express";
import "dotenv/config";
import database from "./db/db.js";
import route from "./routes/route_1.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT;
//for getting
app.use("/", route);
//for posting
app.use("/", route);

//by ID
app.use("/index", route);

app.listen(PORT, () => {
  console.log(`This server is listened in this port : ${PORT}`);
  database();
});
