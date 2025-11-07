import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import "./SignUp.css";

function SignUp() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        if (!firstName || !lastName || !email || !password) {
            setError(" Please enter all the fields");
            return;
        }
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await setDoc(doc(db, "users", userCredential.user.uid), {
                firstName,
                lastName,
                email
            });
            navigate("/login");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="signup-container">
            <div className="signup-box">
                <h2 className="signup-title">Create Account</h2>
                
                <form onSubmit={handleSignUp} className="form">
                    <input type="text" placeholder="First Name"
                        value={firstName} onChange={(e) => setFirstName(e.target.value)}
                        className="input-field"
                    />
                    <input type="text" placeholder="Last Name"
                        value={lastName} onChange={(e) => setLastName(e.target.value)}
                        className="input-field"
                    />
                    <input type="email" placeholder="Email"
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        className="input-field"
                    />
                    <input type="password" placeholder="Password"
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        className="input-field"
                    />
                    <button type="submit" className="btn btn-signup">Sign Up</button>
                </form>

                {error && <p className="error">{error}</p>}

                <p className="login-link">
                    Already have an account? <a href="/login">Login</a>
                </p>
            </div>
        </div>
    );
}

export default SignUp;
