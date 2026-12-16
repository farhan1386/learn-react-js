import { Link } from "react-router-dom";
import AppRoutes from "./App/routes/AppRoutes.jsx";
import "./App.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/" className="nav-logo">
          React Learning
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
};

const App = () => {
  return (
    <div className="portal-app">
      <Navbar />
      <div className="dashboard-container">
        <AppRoutes />
      </div>
    </div>
  );
};

export default App;
