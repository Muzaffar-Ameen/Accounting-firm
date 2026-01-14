import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home/Home"
import "./App.css";
import Header from "./Components/Header";
import Footer from "./Components/footer";
import Form from "./Components/Form";


function App() {
  return (
    <>
      <BrowserRouter>
        <Header title="Accounting professional" searchBar={true} />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/contact" element={<Form />} /> */}
          </Routes>
        </div>
        <Form/>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
