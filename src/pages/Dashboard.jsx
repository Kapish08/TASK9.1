import Navbar from "./Navbar";
import "./Dashboard.css";
import '../App.css';
import Headerimage from "../components/Headerimage.jsx";
import FeaturedArticleList from '../components/FeaturedArticleList.jsx';
import Articlebtn from '../components/article-btn.jsx';
import FeaturedTutorialsList from '../components/FeaturedTutorialList.jsx';
import Tutorialbtn from '../components/tutorial-btn.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Footer from '../components/footer.jsx';

function Dashboard({ isAuthenticated, setIsAuthenticated }) {
  return (
    <div className="dashboard-container">
      <Navbar
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
      />

        <Headerimage />
        <FeaturedArticleList />
        <Articlebtn />
        <FeaturedTutorialsList />
        <Tutorialbtn />
        <Newsletter />
        <Footer />
    </div>
  );
}

export default Dashboard;
