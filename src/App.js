import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import CreateAccount from "./pages/CreateAccount";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Transfer from "./pages/Transfer";
import Transactions from "./pages/Transactions";

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/create" element={<CreateAccount/>}/>
<Route path="/deposit" element={<Deposit/>}/>
<Route path="/withdraw" element={<Withdraw/>}/>
<Route path="/transfer" element={<Transfer/>}/>
<Route path="/transactions" element={<Transactions/>}/>
</Routes>

</BrowserRouter>

);

}

export default App;