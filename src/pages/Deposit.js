import React, { useState } from "react";
import API from "../services/api";
import "./deposit.css";

function Deposit() {

  const [accountNumber,setAccountNumber] = useState("");
  const [amount,setAmount] = useState("");

  const depositMoney = async () => {

    try{

      await API.post("/deposit",{
        accountNumber:accountNumber,
        amount:amount
      });

      alert("Deposit Successful");

    }catch(error){

      alert("Deposit Failed");

    }

  };

  return (

    <div className="deposit-page">

      <div className="deposit-card">

        <h1>Deposit Money</h1>

        <input
        type="text"
        placeholder="Account Number"
        onChange={(e)=>setAccountNumber(e.target.value)}
        />

        <input
        type="number"
        placeholder="Amount"
        onChange={(e)=>setAmount(e.target.value)}
        />

        <button onClick={depositMoney}>
          Deposit
        </button>

      </div>

    </div>

  );
}

export default Deposit;