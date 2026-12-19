import React from "react";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-brand">
                <div className="brand-icon">P</div>
                <div>
                    <h2>PDF VAULT</h2>
                    <span>DOCUMENT STUDIO</span>
                </div>
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#tools">Tools</a>
                <a href="#about">About</a>
            </div>

            <div className="nav-tag">
                <span className="status-dot"></span>
                Your PDF Workspace
            </div>
        </nav>
    );
}

export default Navbar;