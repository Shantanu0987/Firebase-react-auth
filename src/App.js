// import logo from "./logo.svg";
import "./App.css";
import SignupPage from "./pages/signup";
import SigninPage from "./pages/singin";
import Test from "./pages/test";
import { Routes, Route } from "react-router-dom";
import { Welcome } from "./pages/welcome";
function App() {
  return (
    <div className="App">
      <h1>FireBase React-App</h1>
      <Routes>
        <Route path="/" element={<Test />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/welcome" element={<Welcome />} />
      </Routes>
    </div>
  );
}

export default App;
