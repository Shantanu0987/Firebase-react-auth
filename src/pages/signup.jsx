import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { app } from "../firebase";
import { useNavigate } from "react-router-dom";

const auth = getAuth(app);

const SignupPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const Navigate = useNavigate();

  const createuser = async () => {
    if (!email || !password) {
      alert("Please signup first to by filling all fields");
      return;
    }
    if (password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    if (!email.endsWith("@gmail.com")) {
      alert("Email must end with @gmail.com");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password.trim());

      alert("Signup successful 🎉");
      Navigate("/signin");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        alert("This email is already registered. Please sign in.");
      } else {
        alert(err.message);
      }
    }
  };
  return (
    <div className="signup-page">
      <h3>Singup-Page</h3>
      <label htmlFor="">Email</label>
      <input
        type="email"
        required
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <label htmlFor="">Password</label>
      <input
        type="password"
        placeholder="Enter your passwrod"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={createuser} style={{ height: "30px" }}>
        Signup
      </button>
    </div>
  );
};

export default SignupPage;
