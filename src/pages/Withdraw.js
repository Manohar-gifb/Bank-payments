import React, { useState } from "react";
import API from "../services/api";
import "./withdraw.css";

function Withdraw() {

  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");

  const withdrawMoney = async () => {

    try {

      await API.post("/withdraw", {
        accountNumber: accountNumber,
        amount: amount
      });

      alert("Withdraw Successful");

    } catch (error) {

      alert("Withdraw Failed");

    }

  };

  return (

    <div className="withdraw-page">

      <div className="withdraw-card">

        <h1>Withdraw Money</h1>

        <input
          type="text"
          placeholder="Account Number"
          onChange={(e) => setAccountNumber(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={withdrawMoney}>
          Withdraw
        </button>

      </div>

    </div>

  );

}

export default Withdraw;