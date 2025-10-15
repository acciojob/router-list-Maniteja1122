import React from "react";
import { Link, useParams } from "react-router-dom";
const ItemDetails = () => {
    const {userId} = useParams()
    // console.log(val)
  return <div>
     
        <h1>Item {userId}</h1>
        <p>Description for Item {userId}</p>
  </div>;
};

export default ItemDetails;
