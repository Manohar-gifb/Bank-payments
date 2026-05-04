import React from "react";

function Dashboard() {
  return (
    <div className="container mt-4">

      <h2>Bank Dashboard</h2>

      <div className="row mt-4">

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Create Account</h5>
              <p>Open a new bank account</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Transfer Money</h5>
              <p>Send money between accounts</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h5>Transactions</h5>
              <p>View payment history</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;