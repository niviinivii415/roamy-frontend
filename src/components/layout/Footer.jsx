import { Link } from "react-router-dom";
import { APP_NAME } from "../../config/api";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container grid cols-2">
        <div><h3 style={{ color: "#fff" }}>{APP_NAME}</h3><p>AI-guided holiday planning with real travel experts.</p></div>
        <div>
          <p><Link to="/packages">Packages</Link> · <Link to="/group-tours">Group Tours</Link> · <Link to="/about">About</Link> · <Link to="/contact">Contact</Link></p>
          <p>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
