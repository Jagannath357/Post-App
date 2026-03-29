import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [passwordShow, setPasswordShow] = useState(false);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const addNewUser = async () => {
    const response = await fetch("http://localhost:5000/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });
    console.log(response, "response");
    const data = await response.json();
    console.log(data, "data");
    if (response.ok) {
      navigate("/login");
    } else {
      alert("Invalid email or password");
    }
  };

  const handelSubmit = async (e) => {
    e.preventDefault();

    if (username.includes(" ")) {
      setUsernameError("Id can't includes spaces in the middle.");
    } else if (email.includes(" ")) {
      setEmailError("Email can't includes spaces in the middle.");
    } else if (password.includes(" ")) {
      setPasswordError("Password can't includes spaces in the middle.");
    } else {
      const res = await fetch(`http://localhost:5000/user/${username}`, {
        method: "GET",
      });
      const checkuser = await res.json();
      console.log(res);
      console.log(checkuser);
      if (checkuser.length === 0 || !res.ok) {
        setSuccessMessage("User is available");
        addNewUser();
      } else {
        setSuccessMessage("");
        for (let i = 0; i < checkuser.length; i++) {
          if (
            username === checkuser[i].username ||
            email === checkuser[i].email
          ) {
            console.log("user Exist");

            setError("User Exists");
            return;
          } else {
            console.log("User doesn't exist");
          }
        }
      }
    }
  };

  const resetInput = () => {
    setUsername("");
    setPassword("");
    setEmail("");
  };
  const handelUsername = (e) => {
    if (e.target.value === "") {
      setUsernameError("Identifier can't be Empty");
    } else {
      console.log(e.target.value);
      setUsername(e.target.value);
      setUsernameError("");
    }
  };
  const handelPassword = (e) => {
    if (e.target.value === "") {
      setPasswordError("Password can't be Empty");
    } else {
      console.log(e.target.value);
      setPassword(e.target.value);
      setPasswordError("");
    }
  };
  const handelEmail = (e) => {
    if (e.target.value === "") {
      setEmailError("Password can't be Empty");
    } else {
      console.log(e.target.value);
      setEmail(e.target.value);
      setEmailError("");
    }
  };
  const resetAll = () => {
    setError("");
    setUsernameError("");
    setPasswordError("");
    setEmailError("");
    resetInput();
  };
  return (
    <div className="w-dvw h-dvh flex flex-col justify-center items-center font-serif">
      <h1 className="self-center text-4xl max-[600px]:text-3xl text-blue-600 mb-10 underline font-bold">
        SignUp
      </h1>
      <div className="w-[400px] min-h-[370px] max-xsm:w-[95%] bg-blue-300 dark:bg-gray-600 dark:text-white rounded-xl">
        <form onSubmit={handelSubmit}>
          <div className="min-h-[370px] flex flex-col items-center justify-center gap-2 p-5">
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
            <div className="flex flex-col justify-evenly gap-2 self-stretch">
              <label
                htmlFor="username"
                className=" text-2xl max-[600px]:text-lg"
              >
                User Name :
              </label>
              <input
                type="text"
                name="username"
                id="username"
                className="w-80 rounded-lg p-1 max-sm:text-base max-[600px]:h-8
                dark:text-black"
                value={username}
                onChange={handelUsername}
              />
            </div>
            <div
              className={`${
                usernameError
                  ? "text-red-600 self-start text-xsm ps-5"
                  : "hidden"
              }`}
            >
              {"-->" + usernameError}
            </div>
            <div className="flex flex-col justify-evenly gap-2 self-stretch">
              <label htmlFor="email" className=" text-2xl max-[600px]:text-lg">
                Email :
              </label>
              <input
                type="text"
                name="email"
                id="email"
                className="w-80 rounded-lg p-1 max-[600px]:h-8 max-sm:text-base dark:text-black"
                value={email}
                onChange={handelEmail}
              />
            </div>
            <div
              className={`${
                emailError ? "text-red-600 self-start text-xsm ps-5" : "hidden"
              }`}
            >
              {"-->" + emailError}
            </div>
            <div className="flex flex-col gap-2 justify-evenly self-stretch">
              <label
                htmlFor="username"
                className=" text-2xl max-[600px]:text-lg"
              >
                Password :
              </label>
              <div className="flex">
                <div className="relative max-xxsm:w-full">
                  <input
                    type={`${passwordShow ? "text" : "password"}`}
                    name="password"
                    id="password"
                    className="w-80 rounded-lg p-1  max-[600px]:h-8 max-[600px]:text-base max-xxsm:w-full self-stretch relative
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
              Already have an account? <Link to="/login" className="dark:text-blue-500">Login</Link>
            </div>
            <div
              className={`${
                error ? "text-red-600 self-start text-xsm ps-5" : "hidden"
              }`}
            >
              {"-->" + error}
            </div>
            <div
              className={`${
                successMessage
                  ? "text-green-800 self-start text-xsm ps-5"
                  : "hidden"
              }`}
            >
              {"-->" + successMessage}
            </div>
            <div className="w-full flex justify-start gap-6 mt-3 items-center text-lg text-white">
              <button
                type="submit"
                className="w-[100%] bg-blue-600 py-1 rounded-lg"
              >
                SignUp
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
