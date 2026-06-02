import React from "react";
import "./App.css";
import FoodCard from "./FoodCard";

function Friedrice({onAddToCart}) {

  return (

    <div className="biryani">

      <h1 style={{ textAlign: "center" }}>
        FRIED RICE
      </h1>

      <div className="biryani-container">

        <FoodCard
          image="https://salasdaily.com/cdn/shop/products/VegFriedRice.jpg?v=1637640487"
          title="Veg Fried Rice"
          price="150"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://i.ytimg.com/vi/lRzGgs6dK6g/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD7uE8D8z6dxMIxLHtNekIxFpbuoQ"
          title="Chicken Fried Rice"
          price="220"
          onAddToCart={onAddToCart}
        />
                <FoodCard
          image="https://i.ytimg.com/vi/baEIPzmpRaY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDriomiG1tsW24lwXAdc7O4SSvosQ"
          title="Mushroom Fried Rice"
          price="180"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://cookingfromheart.com/wp-content/uploads/2025/11/Paneer-Fried-Rice-Recipe.jpg"
          title="Paneer Fried Rice"
          price="200"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://www.madewithlau.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2F2r0kdewr%2Fproduction%2F2c90f6410d47972d8555dd5ddcbcc47346957d43-1000x668.jpg&w=3840&q=75"
          title="Egg Fried Rice"
          price="180"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://sweetsimplevegan.com/wp-content/uploads/2019/03/Vegan-Filipino-Garlic-Fried-Rice-Sinangag-3-Ingredients-Sweet-Simple-Vegan-Featured-Image.jpg"
          title="Garlic Fried Rice"
          price="180"
          onAddToCart={onAddToCart}
        />
                <FoodCard
          image="https://www.kannammacooks.com/wp-content/uploads/mixed-fried-rice-recipe-1-4.jpg"
          title="Prawns Fried Rice"
          price="230"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://cdn.uengage.io/uploads/7057/image-8466-1773214835.jpg"
          title="Schezwan Fried Rice"
          price="180"
          onAddToCart={onAddToCart}
        />




       

        

      </div>

    </div>

  );
}

export default Friedrice;