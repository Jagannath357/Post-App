import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { changeToDark, changeToLight } from "../redux/action/themeAction";

const NavBar = () => {
  const dispatch = useDispatch();
  const themes = useSelector((state) => state.themeReducer.themes);

  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  function updateWidth() {
    setWindowWidth(window.innerWidth);
  }
  window.addEventListener("resize", updateWidth);

  // const [theme, setTheme] = useState(state.themes);
  const [toggleState, setToggleState] = useState(false);

  const changeTheme = () => {
    if (themes === "Dark") {
      document.body.classList.add("dark");
      document.body.classList.add("theme-background");
    } else {
      document.body.classList.remove("dark");
      document.body.classList.remove("theme-background");

    }
  };

  const darkTheme = () => {
    dispatch(changeToDark());
    // setTheme("Dark");
  };
  const lightTheme = () => {
    dispatch(changeToLight());
    // setTheme("Light");
  };
  useEffect(() => {
    // console.log(state.themes);
    changeTheme();
    // setTimeout(() => {
    //   console.log(state.themes);
    // }, 1000);
  }, [themes]);

  return (
    <div className="w-dvw h-16 bg-blue-500 flex items-center justify-between p-2 text-white fixed top-0 z-50">
      <div className="logo-section">
        <h1 className="text-3xl max-[600px]:text-lg max-md:text-2xl">
          <b className="text-4xl max-sm:text-3xl max-md:text-3xl font-serif">
            CA
          </b>
        </h1>
      </div>
      <div
        className={`${
          windowWidth > 600
            ? "flex"
            : menuOpen
            ? "mobile-nav-container"
            : "hidden"
        } flex-grow flex flex-row justify-end text-lg gap-12 pe-12`}
      >
        <div className={`${windowWidth > 600 ? " hidden": ""} nav-child text-right`}>
          <button
            type="button"
            className={`${menuOpen ? "" : "hidden"}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            &#x2716;
          </button>
        </div>
        <div className="nav-child">Home</div>
        <div
          className={`${
            windowWidth > 600 ? "" : "flex flex-col gap-3"
          } nav-child relative`}
        >
          <div
            className="cursor-pointer"
            onClick={() => setHelpOpen(!helpOpen)}
          >
            Help
          </div>
          <div
            className={`${helpOpen ? "" : "hidden"} ${
              windowWidth > 600
                ? "absolute top-12 left-[0rem] border-2 shadow-lg rounded-tr-xl rounded-br-xl rounded-bl-xl bg-white text-black w-20"
                : "self-stretch flex items-center justify-center"
            } `}
          >
            <ul
              className={`${
                windowWidth > 600
                  ? ""
                  : "w-40"
              } cursor-pointer text-sm`}
            >
              <li className="p-1 hover:bg-blue-500 hover:text-white">
                About Us
              </li>
              <li className="p-1 hover:bg-blue-500 hover:text-white">
                Contact Us
              </li>
            </ul>
          </div>
        </div>
        <div className="nav-child">Products</div>
        <div className="nav-child">
          <Link to="/login">Login</Link>
        </div>
      </div>
      <div className="nav-child flex items-center justify-center">
        <div
          className={`flex-grow-[1] flex justify-end items-center gap-3 pr-8`}
        >
          <button
            type="button"
            className={` bg-yellow-600 text-white px-2 rounded-full`}
            onClick={() => dispatch(changeToLight())}
          >
            L
          </button>
          <button
            type="button"
            className={`bg-gray-600 text-white px-2 rounded-full`}
            onClick={() => dispatch(changeToDark())}
          >
            D
          </button>
        </div>
        <div
          className={`${
            windowWidth > 600 ? "hidden" : "text-3xl"
          } flex-grow-[1] flex justify-end pr-8`}
        >
          <button
            type="button"
            className={`${menuOpen ? "hidden" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            &#9776;
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
