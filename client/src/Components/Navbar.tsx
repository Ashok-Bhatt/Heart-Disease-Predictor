import { Link } from "@tanstack/react-router";
import {navItems} from "../Constants/index.ts"
import {ToggleButton} from "./export.ts";
import {HeartPulse} from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white shadow-md">
      <div className="text-xl font-bold">
        <HeartPulse className="text-red-500 h-10 w-10"/>
      </div>
      <ul className="flex space-x-6">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className="hover:underline [&.active]:font-semibold [&.active]:underline"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
      <ToggleButton/>
    </nav>
  );
};

export default Navbar;