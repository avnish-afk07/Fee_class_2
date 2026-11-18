
import "./home.css";

function Home({ onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#products">Products</a>
        <a href="#admin">Admin</a>
      </div>

      <div className="profile">
        <button className="profile-icon" title="Profile">
          👤
        </button>
        <button className="logout" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Home;
