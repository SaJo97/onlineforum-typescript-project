import { Link, NavLink } from "react-router";
import { useAuth } from "../../context/authContext";
import { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const menuRef = useRef<HTMLUListElement>(null);
  const burgerRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const closeMenu = () => {
    setIsOpen(false);
  };
  const handleLogout = () => {
    logout();
  };
  //Stänger dropdown när man klickar utanför
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(target) &&
        burgerRef.current &&
        !burgerRef.current.contains(target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("wheel", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("wheel", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <nav className="navbar-header">
      <h1>
        <Link to="/">Online Forum</Link>
      </h1>
      <ul className="nav-links">
        {currentUser ? (
          <>
            <li>
              <NavLink to="/createThread">
                <button className="navbar-btn">Skapa Tråd</button>
              </NavLink>
            </li>
            <li>
              <NavLink to="/">
                <button className="navbar-btn" onClick={handleLogout}>
                  Logout
                </button>
              </NavLink>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/auth">
              <button className="navbar-btn">Logga in</button>
            </NavLink>
          </li>
        )}
      </ul>
      <div className="nav-menu" onClick={toggleMenu} ref={burgerRef}>
        <div className={`line ${isOpen ? "open" : ""}`}></div>
        <div className={`line ${isOpen ? "open" : ""}`}></div>
        <div className={`line ${isOpen ? "open" : ""}`}></div>
      </div>
      <ul className={`dropdown ${isOpen ? "open" : ""}`} ref={menuRef}>
        {currentUser ? (
          <>
            <li className="nav-link">
              <NavLink to="/createThread" onClick={closeMenu}>
                <button className="navbar-btn">Skapa Tråd</button>
              </NavLink>
            </li>
            <li className="nav-link">
              <NavLink to="/" onClick={closeMenu}>
                <button className="navbar-btn" onClick={handleLogout}>
                  Logout
                </button>
              </NavLink>
            </li>
          </>
        ) : (
          <li className="nav-link">
            <NavLink to="/auth" onClick={closeMenu}>
              <button className="navbar-btn">Logga in</button>
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
};
export default Navbar;
