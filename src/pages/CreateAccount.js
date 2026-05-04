import React,{useState} from "react";
import API from "../services/api";
import "../styles/bank.css";

function CreateAccount(){

const [name,setName]=useState("");
const [email,setEmail]=useState("");

const createAccount=async()=>{

const res=await API.post("/create",{
name:name,
email:email
});

alert("Account Created: "+res.data.accountNumber);

};

return(

<div className="bank-container">

<div className="bank-card">

<div className="bank-left">
<img src="https://tse3.mm.bing.net/th/id/OIP.me9FEwh98sPLiTsiOcCVNgHaHa?pid=Api&P=0&h=180" alt="bank"/>
</div>

<div className="bank-right">

<div className="bank-title">🏦 MyBank</div>

<h3>Create New Account</h3>

<div className="bank-form">

<input
placeholder="Full Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email Address"
onChange={(e)=>setEmail(e.target.value)}
/>

<button className="bank-btn" onClick={createAccount}>
Create Account
</button>

<div className="bank-link">
Already have an account? Login
</div>

</div>

</div>

</div>

</div>

);

}

export default CreateAccount;