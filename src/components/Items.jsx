import React from 'react'
import { Link } from "react-router-dom";

const Items = () => {
     const link = [
    { id: 1, text: "Item 1" },
    { id: 2, text: "Item 2" },
    { id: 3, text: "Item 3" },
  ];
  return (
    <div>
      <h2>Item Lists</h2>
      <div>
        {link.map((link) => (
          <ul>
            <li>
              <Link to={`/items/${link.id}`}>{link.text}</Link>
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Items

import React from "react";


