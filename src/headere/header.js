import React from "react";
import "./header.css";  
function Header() {

    return (
        <>
        <nav>
            <div className="logo">logo</div>
            <ul>
                <li><a href="/Home">Home</a></li>
                <li><a href="/About">About</a></li>
                <li><a href="/menu">menu</a></li>
                <li><a href="/Services">Services</a></li>
                <li><a href="/Contact">Contact</a></li>
            </ul>

        </nav>
        </>
    )
}
export default Header;