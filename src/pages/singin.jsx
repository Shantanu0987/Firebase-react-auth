import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { app } from "../firebase";
import { useNavigate } from "react-router-dom";

const auth = getAuth(app);
const SigninPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const Navigate = useNavigate();

  const signinUser = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((value) => alert("successfully signed In"))
      .catch((err) => {
        console.log(err.message);
      });
    Navigate("/welcome");
  };
  return (
    <div className="signin-page">
      <h3>Signin-Page</h3>
      <label htmlFor="">Enter your Email</label>
      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />
      <label htmlFor="">Enter your Password</label>
      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      />
      <button onClick={signinUser}>Signin</button>
    </div>
  );
};

export default SigninPage;
