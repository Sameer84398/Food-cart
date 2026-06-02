import React from "react";
import "./App.css";
import FoodCard from "./FoodCard";

function BreadAndNaans({onAddToCart}) {

  return (

    <div className="biryani">

      <h1 style={{ textAlign: "center" }}>
        BREAD AND NAAANS
      </h1>

      <div className="biryani-container">

        <FoodCard
          image="https://www.pachakam.com/wp-content/uploads/2009/05/new-butter-naan.jpg"
          title="Butter Naan "
          price="50"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://hostthetoast.com/wp-content/uploads/2018/08/naan-202-320x320-1-225x225.jpg"
          title="Garlic Naan"
          price="60"
          onAddToCart={onAddToCart}
        />
                <FoodCard
          image="https://www.indianhealthyrecipes.com/wp-content/uploads/2025/08/paratha-recipe.jpg"
          title="Paratha"
          price="60 "
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://dww3ueizok6z0.cloudfront.net/food/banner/22-6f538f5daf0e21339a4048058254481f3fbc276b"
          title="Pulka Roti"
          price="20"
          onAddToCart={onAddToCart}
        />
        <FoodCard
          image="https://speakingaloud.in/wp-content/uploads/2023/09/Aloo-ka-paratha.jpg"
          title="Aloo Paratha"
          price="80"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://www.crownresto.com/wp-content/uploads/2022/08/paneer-kulcha.jpg"
          title="Paneer Kulcha"
          price="120"
          onAddToCart={onAddToCart}
        />
                <FoodCard
          image="https://c.ndtvimg.com/2022-04/2cotsfcg_kulcha_625x300_29_April_22.jpg?im=FaceCrop,algorithm=dnn,width=620,height=350"
          title="Mushroom Kulcha"
          price="120"
          onAddToCart={onAddToCart}
        />

        <FoodCard
          image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAf61Qpxy0_MddfuMNwn_627ob0UQwJUTjmg&s"
          title="Methi Paratha"
          price="110"
          onAddToCart={onAddToCart}
        />




       

        

      </div>

    </div>

  );
}

export default BreadAndNaans;