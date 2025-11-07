
import './footer.css';

function Footer() {
    return(
        <div className="footer">
        <div className="footer-container">
      <div className="footer-column">
        <h3>Explore</h3>
        <a href="/home">Home</a>
        <a href="/question">Questions</a>
        <a href="/article">Articles</a>
        <a href="/tutorial">Tutorials</a>
      </div>
      <div className="footer-column">
        <h3>Support</h3>
        <a href="/faq">FAQs</a>
        <a href="/help">Help</a>
        <a href="/contact us">Contact Us</a>
      </div>
      <div className="footer-column">
        <h3>Stay connected</h3>
        <div className="social-icons">
          <a href="/facebook"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" /></a>
          <a href="/twitter"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" /></a>
          <a href="/instagram"><img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" /></a>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <p><strong>DEV@Deakin 2022</strong></p>
      <a href="/privacy policy">Privacy Policy</a> |
      <a href="/terms">Terms</a> |
      <a href="/code of conduct">Code of Conduct</a>
    </div>
    </div>
    )
}

export default Footer;