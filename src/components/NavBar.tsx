import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router";

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white mb-4">
      <div className="flex gap-5 ">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/store">Store</NavLink>
      </div>
      <FontAwesomeIcon
        icon={faCartShopping}
        className="text-blue-600 text-2xl"
      />
    </nav>
  );
}
