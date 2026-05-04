import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-primary navbar-expand-lg">
      <div className="container">

        <Link className="navbar-brand" to="/">🏦 MyBank</Link>

        <div className="navbar-nav">

          <Link className="nav-link text-white" to="/">
            Dashboard
          </Link>

          <Link className="nav-link text-white" to="/create">
            Create Account
          </Link>

          <Link className="nav-link text-white" to="/deposit">
            Deposit
          </Link>

          <Link className="nav-link text-white" to="/withdraw">
            Withdraw
          </Link>

          <Link className="nav-link text-white" to="/transfer">
            Transfer
          </Link>

          <Link className="nav-link text-white" to="/transactions">
            Transactions
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;