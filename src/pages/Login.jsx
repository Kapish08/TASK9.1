import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import "./Login.css";   

function Login({ setIsAuthenticated }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleEmailLogin = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError(" Please enter both email and password");
            return;
        }
        try {
            await signInWithEmailAndPassword(auth, email, password);
            setIsAuthenticated(true);
            alert("Login successful!✅");
            navigate("/dashboard");
        } catch (err) {
            setError(" Invalid Email or Password");
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            setIsAuthenticated(true);
            alert("Login successful!✅");
            navigate("/dashboard");
        } catch (err) {
            setError("Google login failed");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2 className="login-title">Login Page</h2>

                <form onSubmit={handleEmailLogin} className="form">
                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-field"
                    />
                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input-field"
                    />
                    <button type="submit" className="btn btn-login">
                        Login
                    </button>
                </form>

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-google"
                >
                    Login with Google
                </button>

                {error && <p className="error">{error}</p>}

                <p className="signup-link">
                    Do not have an account? <a href="/signup">Sign up</a>
                </p>
            </div>
        </div>
    );
}

export default Login;
