import React from "react";
import { useNavigate } from "react-router-dom";

const Test = () => {
  const Navigate = useNavigate();

  const handleCLick = () => {
    Navigate("/signup");
  };
  return (
    <div>
      <h1>Click here to go to signUp page</h1>
      <button onClick={handleCLick}>Click me daddy!</button>
    </div>
  );
};
export default Test;
