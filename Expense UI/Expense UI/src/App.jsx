import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [expense, setexpense] = useState("");
  const [amounts, setamounts] = useState("");
  const [arr, setarr] = useState([]);

  const getcall = async () => {
    const res = await axios.get("http://127.0.0.1:7000/index");
    setarr(res.data);
  };

  const postcall = async () => {
    const data = await axios.post("http://127.0.0.1:7000/create-expense", {
      Expense: expense,
      amount: amounts,
    });
    getcall();
  };

  useEffect(() => {
    getcall();
  }, []);

  const tableStyle = {
    border: "2px solid black",
  };

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="enter a expense"
          onChange={(e) => setexpense(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter a amount"
          onChange={(e) => setamounts(e.target.value)}
        />

        <button onClick={postcall}>Add Expense</button>
      </div>

      <table style={tableStyle}>
        <tr>
          <thead style={tableStyle}>
            <th>id</th>
            <th>Expenses</th>
            <th>Amount</th>
          </thead>
        </tr>
        <tbody style={tableStyle}>
          {arr.map((e) => {
            return (
              <tr style={tableStyle}>
                <td style={tableStyle}>{e.id}</td>
                <td style={tableStyle}>{e.Expense}</td>
                <td style={tableStyle}>{e.amount}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
