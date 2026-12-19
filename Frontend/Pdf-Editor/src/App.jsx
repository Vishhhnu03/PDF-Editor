import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import "./App.css";

function App() {
    return (
        <>
            <Navbar />
            <main id="home">
                <Home />
            </main>
        </>
    );
}

export default App;