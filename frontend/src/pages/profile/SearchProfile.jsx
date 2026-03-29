import React, { useRef, useState } from 'react'
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import ProfileImage from "../../assets/images/profile2.png";
import { randomUsers } from "../../services/1000_realistic_users";

const SearchProfile = () => {
    const [open, setOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const mainUserId = useSelector((state) => state.statusReducer.user);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const [searchUser, setSearchUser] = useState("");
    const [searchUserError, setSearchUserError] = useState("");
    const [users, setUsers] = useState([]);
    const searchRef = useRef();

    function updateWidth() {
      setWindowWidth(window.innerWidth);
      // console.log(windowWidth);
      // if (windowWidth > 600) {
      //   console.log(">600px");
      // } else {
      //   console.log("<600px");
      // }
    }
    window.addEventListener("resize", updateWidth);

    const handelSearch = async (e) => {
        setSearchUser(e.target.value);
        setUsers([]);
        setSearchUserError("");
        setTimeout(() => {
            getSearchUsers(searchRef.current.value);
        }, 2000);
    }
    const handelFormSubmit = async (e) => {
        e.preventDefault();
        getSearchUsers(searchRef.current.value);
    }
    const getSearchUsers = async (userToBeSearched) => {
        const res = await fetch("http://localhost:5000/user")
        .catch((err) => console.log(err));
        if (!res.ok) {
            setSearchUserError("Server Error");
            return;
        }
        const data = await res.json();
        // data.forEach((ele)=> console.log(ele.username));

        // let newUserArray = data.map((ele) => {
        //     if (ele.username.toLowerCase().includes(userToBeSearched.toLowerCase())) {
        //       return ele.username;
        //     }
        // });
        // console.log(newUserArray);
        // newUserArray = newUserArray.filter((ele) => ele !== undefined);
        // console.log(newUserArray);
    
        const newUserArray = randomUsers.map((ele) => {
            if (ele.username.toLowerCase().includes(searchUser.toLowerCase())) {
                return ele.username;
            }
            })
            .filter((ele) => ele !== undefined);
        console.log(newUserArray);
        if (!newUserArray || newUserArray.length === 0) {
            setSearchUserError(`No User Found with '${userToBeSearched}'`);
            return;
        }
        console.log(searchUserError);
        setUsers(newUserArray);
        setSearchUserError("");

    }
  return (
    <div className="w-dvw h-dvh dark:bg-slate-700 flex gap-40 pt-10">
      <section
        className={`${windowWidth > 900 ? "flex" : profileMenuOpen ? "flex" : "hidden"} w-64`}
      >
        <div
          className={`${
            windowWidth > 900
              ? "flex"
              : profileMenuOpen
                ? "mobile-profile-menu fixed"
                : "hidden"
          } w-full bg-white ml-8 dark:bg-slate-800 dark:text-white p-2 flex flex-col gap-2 shadow-xl rounded-xl h-fit`}
        >
          <div className="">
            <button
              type="button"
              className={`${windowWidth < 900 ? "" : "hidden"}`}
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            >
              &#x2716;
            </button>
          </div>
          <Link to={`http://localhost:3000/profile`}>
            <div className="flex mb-2">
              <div>
                <img
                  src={ProfileImage}
                  alt="Profile Image"
                  className="h-12 rounded-full"
                />
              </div>
              <div className="w-2/3 ps-5">
                <h1 className="text-xl font-semibold my-1">{mainUserId}</h1>
                <h3 className="text-sm">Silicon University</h3>
              </div>
            </div>
          </Link>
          <hr className="bg-black h-[1.5px]" />
          <div className="text-lg ps-5 pt-2">
            <ul className="flex flex-col gap-4">
              <li
                className="cursor-pointer hover:text-xl font-semibold"
                onClick={() => navigate(`/profile`)}
              >
                Profile
              </li>
              <li
                className="cursor-pointer hover:text-xl font-semibold"
                onClick={() => navigate(`/profile/dashboard`)}
              >
                Dashboard
              </li>
              <li className="cursor-pointer hover:text-xl font-semibold">
                Connections
              </li>
              <li className="cursor-pointer hover:text-xl font-semibold">
                Folowers
              </li>
              {/* <li
                className="cursor-pointer hover:text-xl font-semibold"
                onClick={() => navigate(`/profile/${id}/post/all`)}
              >
                All Posts
              </li> */}
              <li
                className="cursor-pointer hover:text-xl font-semibold"
                onClick={() => navigate(`/profile/settings`)}
              >
                Settings
              </li>
              {/* <li
                className="cursor-pointer hover:text-xl font-semibold"
                onClick={() => logOutUser()}
              >
                Logout{"->"}
              </li> */}
            </ul>
          </div>
        </div>
      </section>
      <div
        className={`${
          windowWidth > 900 ? "hidden" : profileMenuOpen ? "hidden" : "flex"
        } self-start ps-4 mb-3 z-20`}
      >
        <button
          type="button"
          className="text-2xl"
          onClick={() => setProfileMenuOpen(!profileMenuOpen)}
        >
          &#9776;
        </button>
      </div>
      <section className="flex-grow flex flex-col">
        <div className="w-fit self-center">
          <form onSubmit={handelFormSubmit}>
            <div className="flex">
              <input
                type="search"
                name="user"
                id="user"
                className="w-96 h-10 px-2"
                value={searchUser}
                onChange={handelSearch}
                ref={searchRef}
              />
              <button
                type="submit"
                className="text-3xl bg-slate-950"
              >
                🔍
              </button>
            </div>
          </form>
        </div>
        <div className="bg-green-600 mt-10 ps-7 max-h-[80%]">
          <div className={`${searchUserError && searchUser ? "" : "hidden"} text-2xl p-2 text-red-500`}>
            {searchUserError}
          </div>
          <div className={`${!searchUserError && searchUser && users.length === 0 ? "" : "hidden"} text-2xl p-2 text-white`}>
            User Loading.....
          </div>
          <div className={`${!searchUser ? "" : "hidden"} text-2xl p-2 text-blue-700`}>Search for users</div>
          <div
            className={`${searchUserError || !searchUser ? "hidden" : ""} text-blue-700 max-h-full py-4 flex flex-col gap-2 overflow-y-scroll`} style={{scrollbarWidth: "thin"}}>
            {
                users.map((ele)=>{
                    return <div className='border p-2 cursor-pointer' onClick={()=> navigate(`/profile/${ele}`)}>{ele}</div>
                })
            }
          </div>
        </div>
      </section>
    </div>
  );
}

export default SearchProfile;