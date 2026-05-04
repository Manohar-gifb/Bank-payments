import React, { useState } from "react";
import API from "../services/api";
import "./transfer.css";

function Transfer() {

  const [senderAccount, setSenderAccount] = useState("");
  const [receiverAccount, setReceiverAccount] = useState("");
  const [amount, setAmount] = useState("");

  const transferMoney = async () => {

    try {

      await API.post("/transfer", {
        senderAccount: senderAccount,
        receiverAccount: receiverAccount,
        amount: amount
      });

      alert("Transfer Successful");

    } catch (error) {

      alert("Transfer Failed");

    }

  };

  return (

    <div className="transfer-page">

      <div className="transfer-card">

        <h1>Transfer Money</h1>

        <input
          type="text"
          placeholder="Sender Account Number"
          onChange={(e) => setSenderAccount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Receiver Account Number"
          onChange={(e) => setReceiverAccount(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={transferMoney}>
          Transfer
        </button>

      </div>

    </div>

  );
}

export default Transfer;