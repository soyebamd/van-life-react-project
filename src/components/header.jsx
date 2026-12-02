import { NavLink } from "react-router";
import Avatar from "../assets/avatar-icon.png";
export default function Header() {
  return (
    <header className="flex flex-wrap md:flex-nowrap md:justify-between  min-h-22.75 px-5">
      <h1 className="text-2xl  font-inter flex items-center">#VANLIFE</h1>

      <ul className="flex gap-4 md:gap-6 items-center font-semibold text-base grid-cols-1">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-orange-500 font-bold" : "text-gray-700"
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-orange-500 font-bold" : "text-gray-700"
            }
          >
            Vans
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/vans"
            className={({ isActive }) =>
              isActive ? "text-orange-500 font-bold" : "text-gray-700"
            }
          >
            Vans List
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "text-orange-500 font-bold" : "text-gray-700"
            }
          >
            Contact
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/host"
            className={({ isActive }) =>
              isActive ? "text-orange-500 font-bold" : "text-gray-700"
            }
          >
            Dashboard
          </NavLink>
        </li>
      </ul>
      <img src={Avatar} alt="User Avatar" className="w-6 h-6" />
    </header>
  );
}
