import React from "react";
import { assets } from "../assets/assets";

const StarRating = ({ rating = 4 }) => {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <img
      key={index}
      src={rating > index ? assets.starIconFilled : assets.starIconOutlined}
      alt="star-icon"
      className="w-4.5 h-4.5"
    />
  ));
  return <>{stars}</>;
};

export default StarRating;
