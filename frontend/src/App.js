import React from "react";
import "./index.css";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import Main from "./utility_pages/Main";
import { useSelector, useDispatch } from "react-redux";
import { changeToDark, changeToLight } from "./redux/action/themeAction";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Main />
      </div>
    </BrowserRouter>
  );
}

export default App;
