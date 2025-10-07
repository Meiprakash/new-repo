import mongoose from "mongoose";

const expenseShema = new mongoose.Schema(
  {
    id: {
      type: Number,
      default: Date.now(),
    },
    Expense: {
      type: String,
    },
    amount: String,
  },
  { timestamps: true }
);

const expenseModel = mongoose.model("expense", expenseShema);
export default expenseModel;
