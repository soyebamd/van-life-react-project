import { Outlet } from "react-router";
import { NavLink } from "react-router";

// only visible for user login

export default function DashboardLayout() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <NavLink
              to="."
              end
              className={({ isActive }) =>
                isActive ? "text-orange-500 font-bold" : ""
              }
            >
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="income"
              className={({ isActive }) =>
                isActive ? "text-orange-500 font-bold" : ""
              }
            >
              Income
            </NavLink>
          </li>

          <li>
            <NavLink
              to="vans"
              className={({ isActive }) =>
                isActive ? "text-orange-500 font-bold" : ""
              }
            >
              Vans
            </NavLink>
          </li>

          <li>
            <NavLink
              to="reviews"
              className={({ isActive }) =>
                isActive ? "text-orange-500 font-bold" : ""
              }
            >
              Reviews
            </NavLink>
          </li>
        </ul>
      </nav>

      <Outlet />
    </div>
  );
}
