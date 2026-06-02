// App.jsx
import React, { useState } from "react";
import "./App.css";
import FoodCard from "./FoodCard";
import Friedrice from "./friedrice";
import BreadAndNaans from "./breadandnaans";
import Pizza from "./pizza";
import Biryani from "./biryani";
import cartLogo from "./shopping-cart.png";
import Cart from "./Cart";

function App() {

  const [currentPage, setCurrentPage] = useState("biryani");

 const [cart, setCart] = useState([]);

const handleAddToCart = (item) => {
  setCart([...cart, item]);
};
   
  return (
    <div>

      <div className="navbar">

        <div className="logo" >
          <img src={cartLogo} alt="logo" style={{ width:"80px",height:"80px",objectFit:"contain" ,cursor:"pointer"   }} onClick={() => setCurrentPage("cart")} />
         <span>{cart.length}</span>
        </div>

        <div className="navbar-links">

          <span onClick={() => setCurrentPage("biryani")}>
            Biryani
          </span>

          <span onClick={() => setCurrentPage("pizza")}>
            Pizza
          </span>

          <span onClick={() => setCurrentPage("friedrice")}>
            Fried Rice
          </span>


          <span onClick={() => setCurrentPage("breadandnaans")}>
            Bread and Naans
          </span>

        </div>

      </div>



      {currentPage === "biryani" && (
      
        <Biryani onAddToCart={handleAddToCart} />
      )}



      {currentPage === "pizza" && (

        
        <Pizza onAddToCart={handleAddToCart} />
      )}



   {currentPage === "friedrice" && (
       
        <Friedrice onAddToCart={handleAddToCart} />
      
      )}


      {currentPage === "breadandnaans" && (
        <BreadAndNaans onAddToCart={handleAddToCart} />
      )}
      {currentPage === "cart" && (
  <Cart cart={cart}  setCart={setCart}/>
)}
    </div>
  );
}

export default App;