import React from "react";
import "./Home.css";
function Home() {
    return (
      <>
        <div className="home-container">
          <h1>home</h1><hr className="h"/>
          <input className="mn" type="text" placeholder="Search..." />
          <input className="mn" type="password" placeholder='pasword' />
          <button className="n">Login</button>
        </div>
      </>
    );
}
export default Home;