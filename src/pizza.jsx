import React from "react";
import "./App.css";
import FoodCard from "./FoodCard";

function Pizza({onAddToCart}) {    
  return(



    <div className="biryani">

      <h1 style={{ textAlign: "center" }}>
        PIZZA MANIA
      </h1>

      <div className="biryani-container">

        <FoodCard
          image="https://www.foodandwine.com/thmb/Wd4lBRZz3X_8qBr69UOu2m7I2iw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/classic-cheese-pizza-FT-RECIPE0422-31a2c938fc2546c9a07b7011658cfd05.jpg"
          title="Classic Cheese Pizza"
          price="300"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://www.oetker.in/assets/recipes/assets/2d2a87f7533e439aa3e6ed9bd63656e7/1272x764/tandoori-pizza.webp"
          title="Tandoori Pizza"
          price="350"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://cdn.uengage.io/uploads/5/image-694925-1715678908.png"
          title="Pepperoni Pizza"
          price="400"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          title="Mexican Pizza"
          price="450"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://static.vecteezy.com/system/resources/thumbnails/047/734/497/small/enjoy-the-delicious-flavors-of-a-vegetarian-pizza-with-fresh-tomatoes-onions-and-green-peas-on-a-crispy-crust-from-a-nearby-pizzeria-add-basil-herbs-parsley-and-spices-for-an-extra-kick-photo.jpg"
          title="Vegetarian Pizza"
          price="300"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://cdn.uengage.io/uploads/5/image-342266-1715596630.png"
          title="Double Cheese Pizza"
          price="400"
          onAddToCart={onAddToCart}
        />


        <FoodCard
          image="https://www.simplyrecipes.com/thmb/KRw_r32s4gQeOX-d07NWY1OlOFk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Homemade-Pizza-Dough-Lead-Shot-1c-c2b1885d27d4481c9cfe6f6286a64342.jpg"
          title="Mushroom Pizza"
          price="350"
          onAddToCart={onAddToCart}
        />



        <FoodCard
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpWOkeCCgMKCQygnqFhp14LyKDUHabnoh-1w&s"
          title="Tamato Basil Pizza"
          price="300"
          onAddToCart={onAddToCart}
        />


      </div>

    </div>

  )
}
export default Pizza;