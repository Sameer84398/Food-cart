


import React from "react";
import "./App.css";
import FoodCard from "./FoodCard";
import Cart from "./Cart";
function Biryani({onAddToCart}) {
  return (
    <div className="biryani">
      <h1 style={{ textAlign: "center" }}>Biryani</h1>
      <div className="biryani-container">

        <FoodCard
          image="https://authenticroyal.com/wp-content/uploads/2024/05/How-to-Make-Chicken-Biryani-Video.jpg"
          title="Hyderabadi Chicken Biryani"
          price="250"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://www.cookingcarnival.com/wp-content/uploads/2025/09/Vegetable-Dum-Biryani-5-500x500.jpg"
          title="Veg Biryani"
          price="200"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://delishglobe.com/wp-content/uploads/2024/10/Mutton-Biryani.png"
          title="Mutton Biryani"
          price="400"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiZi6WuYxKQPjZdFywAnpqY9n7iOZ39-5sHw&s"
          title="Egg Biryani"
          price="300"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://b.zmtcdn.com/data/pictures/chains/1/19533071/4e36607698b3864c636e935f459a3f72.jpg"
          title="Pot Biryani"
          price="550"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://www.indianhealthyrecipes.com/wp-content/uploads/2021/12/chicken-biryani-recipe.jpg"
          title="Murgh Biryani"
          price="350"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://b.zmtcdn.com/data/pictures/chains/1/19533071/4e36607698b3864c636e935f459a3f72.jpg"
          title="Pot Biryani"
          price="250"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://i.pinimg.com/736x/9c/18/70/9c1870b7f41e8d80049bf3f0fef96400.jpg"
          title="Tandoori Biryani"
          price="250"
          onAddToCart={onAddToCart}
        />

      </div>
    </div>
  );
}

export default Biryani;