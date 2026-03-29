import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login, logout } from "../redux/action/statusAction";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [identifierError, setIdentifierError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [passwordShow, setPasswordShow] = useState(false);
  const navigate = useNavigate();
  const status = useSelector((state) => state.statusReducer);
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (identifier.match("@") || identifier.match(".")) {
      console.log("Email");
      // const res = fetch(`http://localhost:5000/user/${identifier}`)
      // setIdentifier();
    } else {
      console.log("Username");
    }

    if (identifier.includes(" ")) {
      setIdentifierError("Id can't includes spaces in the middle.");
    } else if (password.includes(" ")) {
      setPasswordError("Password can't includes spaces in the middle.");
    } else {
      const response = await fetch(`http://localhost:5000/user/${identifier}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await response.json();
      console.log(response);
      console.log(data);

      if (response.ok) {
        console.log("data", data);
        // setIdentifier(data[0].username);
        setTimeout(() => {
          dispatch(login(data[0].username));
          navigate("/post");
        }, 2000);
        setError("");
      } else {
        resetInput();
        setError("User not found. Plese try again.");
      }
    }
  };
  const resetInput = () => {
    setIdentifier("");
    setPassword("");
  };
  const handelIdentifier = (e) => {
    if (e.target.value === "") {
      setIdentifierError("Identifier can't be Empty");
    } else {
      setIdentifier(e.target.value);
      setIdentifierError("");
    }
  };
  const handelPassword = (e) => {
    if (e.target.value === "") {
      setPasswordError("Password can't be Empty");
    } else {
      setPassword(e.target.value);
      setPasswordError("");
    }
  };
  const resetAll = () => {
    setError("");
    setIdentifierError("");
    setPasswordError("");
    resetInput();
  };
  return (
    <div className="w-dvw h-dvh flex flex-col justify-center items-center font-serif dark:bg-gray-700">
      <h1 className="self-center text-4xl max-[600px]:text-3xl text-blue-600 dark:text-white mb-10 underline decoration-wavy font-bold">
        Login
      </h1>
      <div className="w-[400px] min-h-[300px] max-xsm:w-[98%] bg-blue-300 dark:bg-gray-800 dark:text-white rounded-xl">
        <form onSubmit={handleSubmit}>
          <div
            className={`${
              identifierError || passwordError ? "gap-2" : "gap-3"
            } min-h-[300px] flex flex-col items-center justify-center p-5`}
          >
            <div className="headder w-full flex justify-between">
              <button
                type="button"
                className="self-start px-2 py-1 border-2 bg-green-500 text-white"
                onClick={resetAll}
              >
                &#x21bb;
              </button>
              <button
                type="button"
                className="px-3 py-1 rounded-lg"
                onClick={() => navigate("/")}
              >
                &#x2716;
              </button>
            </div>
            <div className="flex justify-evenly gap-4 self-stretch flex-col">
              <label
                htmlFor="identifier"
                className=" text-2xl max-[600px]:text-lg"
              >
                UserId / Email :
              </label>
              <input
                type="text"
                name="identifier"
                id="identifier"
                className="w-80 rounded-lg p-1 text-lg max-sm:h-8 max-sm:text-xs dark:text-black"
                value={identifier}
                onChange={handelIdentifier}
              />
            </div>
            <div
              className={`${
                identifierError
                  ? "text-red-600 self-start text-xsm ps-5"
                  : "hidden"
              }`}
            >
              {"-->" + identifierError}
            </div>
            <div className="flex gap-4 justify-evenly self-stretch flex-col">
              <label
                htmlFor="password"
                className=" text-2xl  max-[600px]:text-lg"
              >
                Password :
              </label>
              <div className="flex">
                <div className="relative max-xsm:w-80">
                  <input
                    type={`${passwordShow ? "text" : "password"}`}
                    name="password"
                    id="password"
                    className="w-80 rounded-lg p-1  max-sm:h-8 max-[600px]:text-xs max-xxsm:w-full self-stretch relative
                    dark:text-black"
                    value={password}
                    onChange={handelPassword}
                  />
                  <button
                    type="button"
                    className="text-black rounded-xl absolute top-1 right-2"
                    onClick={() => setPasswordShow(!passwordShow)}
                  >
                    {passwordShow ? <>&#x1f6ab;</> : <>&#x1f441;</>}
                  </button>
                </div>
              </div>
            </div>
            <div
              className={`${
                passwordError
                  ? "text-red-600 self-start text-xsm ps-5"
                  : "hidden"
              }`}
            >
              {"-->" + passwordError}
            </div>
            <div>
              Create account?{" "}
              <Link to="/signup" className="dark:text-blue-500">
                {" "}
                Sign Up
              </Link>
            </div>
            <div
              className={`${
                error ? "text-red-600 self-start text-xsm ps-5" : "hidden"
              }`}
            >
              {"-->" + error}
            </div>

            <div className="w-full flex justify-between gap-16 mt-3 items-center text-lg text-white">
              <button
                type="submit"
                className="w-[100%] bg-blue-600 py-1 rounded-lg"
              >
                Login
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
