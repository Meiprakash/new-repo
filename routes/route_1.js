import express from "express";
import expenseModel from "../models/expenses.js";
import database from "../db/db.js";

const route = express.Router();

route.post("/create-expense", async (req, res) => {
  const expenses = req.body;
  const result = await expenseModel.create(expenses);
  res.send(result);
});

route.get("/index", async (req, res) => {
  const expenses = await expenseModel.find();
  res.send(expenses);
});

route.get("/get-taskbyID/:id", async (req, res) => {
  try {
    const task = await expenseModel.findOne({ id: req.params.id });
    res.send({ data: task });
  } catch (e) {
    console.log(`error${e.message}`);
  }
});
export default route;
