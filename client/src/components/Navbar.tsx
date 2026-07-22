import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <div className="fixed top-0 flex row items-center justify-between w-full px-4 md:px-12 border-b border-purple-700 bg-purple-100 h-18 z-[100]">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden">
          <img alt="menu" src="./icons/menu.svg" className="w-6 h-6" />
        </button>
      </div>
      <div className="flex flex-col justify-center items-center">
        <img alt="logo" src="./icons/logo.svg" className="relative aspect-square w-8 h-8" />
        <div className="flex md:hidden text-base text-purple-950 font-bold">Notes App</div>
      </div>
      <div className="hidden md:flex text-xl text-purple-950 font-bold">Notes App</div>
      <div className="group relative">
        <button
          onClick={toggleMenu}
          className="flex flex-row overflow-hidden max-w-25 text-ellipsis gap-2 items-center"
        >
          <span className="truncate">{user?.username}</span>
          <img alt="user" src="./icons/user.svg" className="relative w-8 h-8 aspect-square" />
        </button>
        <div
          className={`absolute right-0 top-full w-32 rounded border border-purple-700 bg-white shadow-lg
            ${isMenuOpen ? "flex" : "hidden"} flex-col
            md:group-hover:flex md:hidden`}
        >
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;