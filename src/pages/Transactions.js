import React, { useState } from "react";
import API from "../services/api";
import "./transactions.css";
function Transactions() {

  const [accountNumber, setAccountNumber] = useState("");
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {

    try {

      const res = await API.get("/transactions/" + accountNumber);

      setTransactions(res.data);

    } catch (error) {

      alert("Error fetching transactions");

    }

  };

  return (

<div className="transactions-page">

<h2 className="transaction-title">
Transaction History
</h2>

<div className="container">

<div className="card p-4 shadow mb-4">

<input
className="form-control mb-3"
placeholder="Enter Account Number"
onChange={(e)=>setAccountNumber(e.target.value)}
/>

<button className="btn btn-primary" onClick={fetchTransactions}>
View Transactions
</button>

</div>

<table className="table table-bordered table-striped">

<thead className="table-dark">
<tr>
<th>ID</th>
<th>Sender</th>
<th>Receiver</th>
<th>Amount</th>
<th>Date</th>
</tr>
</thead>

<tbody>

{transactions.map((t) => (

<tr key={t.id}>
<td>{t.id}</td>
<td>{t.senderAccount}</td>
<td>{t.receiverAccount}</td>
<td>{t.amount}</td>
<td>{t.date}</td>
</tr>

))}

</tbody>

</table>

</div>

</div>

);
}

export default Transactions;