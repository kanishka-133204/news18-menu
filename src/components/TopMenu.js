import { useState } from 'react';
import './TopMenu.css';
import { menuItems } from '../data/news';

function TopMenu() {
  // track karo konsa item selected hai — default "Home"
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <div className="top-menu">
      {menuItems.map((item) => (
        <div
          key={item}
          className={`menu-item ${activeItem === item ? "active" : ""}`}
          onClick={() => setActiveItem(item)}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

export default TopMenu;