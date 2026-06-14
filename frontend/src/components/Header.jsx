import { FaBell, FaSearch } from "react-icons/fa";

function Header() {
  return (
    <div className="header">
      <div>
        <h2>Welcome Back, Admin 👋</h2>
        <p>Here's what's happening at your hospital today.</p>
      </div>

      <div className="header-right">

        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            className="search-box"
          />
        </div>

        <div className="notification">
          <FaBell />
        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="admin"
        />
      </div>
    </div>
  );
}

export default Header;