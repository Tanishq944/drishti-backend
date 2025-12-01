import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-blue-700 text-white px-6 py-4 flex justify-between shadow-lg"
    >
      <h1 className="text-2xl font-bold">Project Drishti 👁️</h1>

      <div className="flex gap-4">
        <Link to="/" className="hover:text-gray-200">Live Feed</Link>
        <Link to="/Dashboard" className="hover:text-gray-200">Dashboard</Link>
        <a className="hover:text-gray-200" href="#">Reports</a>
      </div>
    </motion.nav>
  );
}
