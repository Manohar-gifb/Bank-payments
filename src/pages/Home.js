import React from "react";
import { FaUniversity, FaExchangeAlt, FaCreditCard, FaHandHoldingUsd, FaChartLine, FaHeadset } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./home.css";

function Home(){

const navigate = useNavigate();

return(

<div className="home">

{/* HERO SECTION */}

<div className="hero">

<div className="hero-left">

<h1>ALL YOUR BANKING IN ONE PLATFORM</h1>

<p>
Manage accounts, transfer money, track transactions
and access banking services anytime.
</p>

<button onClick={()=>navigate("/dashboard")}>
Get Started
</button>

</div>

<div className="hero-right">

<img
src="https://images.openai.com/static-rsc-3/59a70jRS6Kmcu7TAdO9EVwLP20iHOwdNFoWgdQEPoAUdLm8G0IVLD82YFrTwdDVrU7L3q_obA6BbkjzAKj5pcyzQJfgpXhHIVe0u-C5p9qQ?purpose=fullsize&v=1https://images.openai.com/static-rsc-3/ENcKzZNU-EGHCqVHhMgjrXaRqMvqYMVIy_QHif9wFwmOcrDoYOONPpUfZpDJqKlCo1zoYJH6QOBI9vSyLsABtLNJ59ao2bZ1tUOu07lUaww?purpose=fullsize&v=1https://images.openai.com/static-rsc-3/ENcKzZNU-EGHCqVHhMgjrXaRqMvqYMVIy_QHif9wFwmOcrDoYOONPpUfZpDJqKlCo1zoYJH6QOBI9vSyLsABtLNJ59ao2bZ1tUOu07lUaww?purpose=fullsize&v=1"
alt="bank"
/>

</div>

</div>


{/* SERVICES SECTION */}

<div className="services">

<h2>Our Banking Services</h2>

<div className="service-grid">

<div className="service-card">
<FaUniversity className="service-icon"/>
<h3>Account Management</h3>
<p>Check balance and manage your accounts easily.</p>
</div>

<div className="service-card">
<FaExchangeAlt className="service-icon"/>
<h3>Money Transfers</h3>
<p>Send and receive money securely.</p>
</div>

<div className="service-card">
<FaCreditCard className="service-icon"/>
<h3>Card Services</h3>
<p>Manage debit and credit cards.</p>
</div>

<div className="service-card">
<FaHandHoldingUsd className="service-icon"/>
<h3>Loans</h3>
<p>Apply for personal or home loans.</p>
</div>

<div className="service-card">
<FaChartLine className="service-icon"/>
<h3>Investments</h3>
<p>Grow your savings with investments.</p>
</div>

<div className="service-card">
<FaHeadset className="service-icon"/>
<h3>24/7 Support</h3>
<p>Customer support anytime you need.</p>
</div>

</div>

</div>

{/* BENEFITS SECTION */}

<div className="benefits">

<h2>Why Choose MyBank?</h2>

<div className="benefit-grid">

<div>
<h3>Secure Banking</h3>
<p>Advanced encryption keeps your data safe.</p>
</div>

<div>
<h3>Fast Transactions</h3>
<p>Transfer money instantly anywhere.</p>
</div>

<div>
<h3>Easy Access</h3>
<p>Access banking services from anywhere.</p>
</div>

</div>

</div>
<div className="footer">

<h3>MyBank</h3>

<p>
Secure digital banking platform for managing accounts,
transfers and investments.
</p>

<p>© 2026 MyBank. All Rights Reserved.</p>

</div>
</div>

)

}

export default Home;