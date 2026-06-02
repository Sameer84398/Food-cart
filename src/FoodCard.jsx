// FoodCard.jsx

import React from "react";

function FoodCard(props) {
  return (
    <div className="food-card">

      <img src={props.image} alt={props.title} />

      <h2>{props.title}</h2>

      <p>Price: ₹{props.price}</p>

   <button onClick={() => props.onAddToCart({ title: props.title, price: props.price })}>
  Add To Cart
</button>

    </div>
  );
}

export default FoodCard;