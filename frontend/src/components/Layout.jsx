/*// src/components/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom"; // <-- import this
import SearchBar from "./SearchBar";
import "../App.css"; // for .header-text styling
import { Link } from "react-router-dom"; // 👈 Add at the top

const Layout = ({ children }) => {
  return (
    <div>
      <Link to="/" className="header-text">
        umai
      </Link>
      <SearchBar />
      <main>
        <Outlet /> {}
      </main>
    </div>
  );
};

export default Layout;
*/
// src/components/Layout.jsx
import React from "react";
import { Outlet, Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "../css/App.css"; // for .header-text styling

const Layout = ({
  isLoggedIn,
  setIsLoggedIn,
  favouriteRestaurants,
  setFavouriteRestaurants,
  cart,
  setCart,
}) => {
  const handleSearch = (query) => {
    // You can implement search logic here if needed
    console.log("Search query:", query);
  };

  return (
    <div>
      <Link to="/" className="header-text">
        umai
      </Link>
      <SearchBar
        placeholder="Search..."
        onSearch={handleSearch}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        favouriteRestaurants={favouriteRestaurants}
        setFavouriteRestaurants={setFavouriteRestaurants}
      />
      <main>
        <Outlet
          context={{
            isLoggedIn,
            setIsLoggedIn,
            favouriteRestaurants,
            setFavouriteRestaurants,
            cart,
            setCart,
          }}
        />
      </main>
    </div>
  );
};

export default Layout;