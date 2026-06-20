import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/register">Register</Link>
      <Link to="/login">Login</Link>
      <Link to="/booking">Booking</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/my-bookings">My Bookings</Link>
    </nav>
  );
}

export default Navbar;