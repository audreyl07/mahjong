import { NavLink } from "react-router-dom";

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive ? "navbar-link active" : "navbar-link";

  return (
    <nav className="navbar">
      <NavLink className={getLinkClass} to="/" end>Home</NavLink>
      <NavLink className={getLinkClass} to="/how-to-play">How to Play</NavLink>
      <NavLink className={getLinkClass} to="/rules">Rules</NavLink>
      <NavLink className={getLinkClass} to="/pointsystem">Points</NavLink>
      <NavLink className={getLinkClass} to="/pointcalculator">Calculator</NavLink>
      <NavLink className={getLinkClass} to="/notes">Notes</NavLink>
    </nav>
  );
}

export default Navbar;