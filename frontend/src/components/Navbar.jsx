import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <ul className="flex space-x-4">
        <li>
          <Link to="/" className="hover:underline">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/products" className="hover:underline">
            Products
          </Link>
        </li>
        <li>
          <Link to="/categories" className="hover:underline">
            Categories
          </Link>
        </li>
        <li>
          <Link to="/suppliers" className="hover:underline">
            Suppliers
          </Link>
        </li>
        <li>
          <Link to="/billing" className="hover:underline">
            Billing
          </Link>
        </li>
        <li>
          <Link to="/stock-alerts" className="hover:underline">
            Stock Alerts
          </Link>
        </li>
        <li className="ml-auto">
          <Link to="/login" className="hover:underline">
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}
