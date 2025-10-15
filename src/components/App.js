import React from "react";
import "./../styles/App.css";
import Home from "./Home";
import Items from "./Items";
import ItemDetails from "./ItemDetails";
import { Route, Routes } from "react-router-dom";


const App = () => {
  return (
    <div>
      {/* Do not remove the main div */}
      <Routes>
        <Route path="/" element={<Items/>} />
        <Route path="/:userId" element={<ItemDetails/>} />
      </Routes>
    </div>
  );
};

export default App;
