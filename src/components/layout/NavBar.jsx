import { NavLink, useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();

    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    isActive ? "text-blue-600 font-semibold" : "text-gray-500 hover:text-black";

  return (
    <div className="bg-white shadow">
      <div className="container flex items-center justify-between p-5 mx-auto">
        <nav className="space-x-6">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          {role === "admin" && (
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          )}

          {role === "user" && (
            <NavLink to="/user" className={linkClass}>
              User
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-4">
          <p className="font-semibold capitalize">{role}</p>

          {role && (
            <button
              onClick={logout}
              className="px-4 py-2 text-white bg-red-500 rounded-lg"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
