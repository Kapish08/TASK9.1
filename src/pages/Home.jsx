import Navbar from "./Navbar";
import "./Home.css";
import homeImage from "../images/3.png";

function Home({ isAuthenticated, setIsAuthenticated }) {
  return (
    <div className="home-container">
      <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      {!isAuthenticated && (
        <div className="welcome-box">
          <img src={homeImage} alt="Welcome" className="welcome-image" />
        </div>
      )}
    </div>
  );
}

export default Home;
