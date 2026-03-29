import React, { useEffect, useState } from "react";
import Footer from "../../utility_pages/Footer";
import ProfileImage from "../../assets/images/profile2.png";
import Post from "./Post";
import Advertise from "./Advertise";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProfileBar from "../../utility_pages/ProfileBar";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/action/statusAction";
import OtherPost from "./OtherPost";
import axios from "axios";
import { getUserById } from "../../services/api";
const OtherProfile = () => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);
  const [reversedPosts, setReversedPosts] = useState([]);
  const [user, setUser] = useState([]);
  const [postMessage, setPostMessage] = useState("");
  const [newPostCount, setNewPostCount] = useState(0);
  const [connectionRequest, setConnectionRequest] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const userStatus = useSelector((state) => state.statusReducer);
  const mainUserId = userStatus.user;
  const dispatch = useDispatch();

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const moveUserError = async () => {
    try {
      const res = await getUserById(id);
      const data = res.data;
      if(data[0].username === userStatus.user){
        navigate('/profile');
      }
    } catch (error) {
      const errMessage = error.response.data.message;
      console.log(errMessage);
      const message = {
        user: id,
        status: "Not Resistered",
      };
      navigate("/profile/error", { state: message });
    }
  };
  useEffect(() => {
    moveUserError();
  }, []);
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

  const handelSubmit = async (e) => {
    e.preventDefault();
    // console.log(e.target);
    if (title !== "" || title !== null || content !== "" || content !== null) {
      const response = await fetch(`http://localhost:5000/user/${id}/post`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          content: content,
        }),
      });
      // console.log(response);
      const data = await response.json();
      // console.log(data.data, "Post Created");
      // console.log(title, content);
      //setPosts((prev)=>prev.concat(data));
      setNewPostCount((prev) => prev + 1);
      handelReset();
    } else {
      // console.log("Form is Empty!");
    }
  };

  const handelGetUser = async () => {
    try {
      const res = await fetch(`http://localhost:5000/user/${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      const us = await res.json();
      // console.log(res);
      // console.log(us);
      setUser(us);
    } catch (error) {
      console.error(error);
    }
  };

  const getData = async () => {
    // console.log(id);
    const response = await fetch(`http://localhost:5000/user/${id}/post`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    // console.log(response);
    const data = await response.json();
    // console.log(data, "data");

    if (data.length === 0 || !response.ok) {
      setPostMessage("No Post added Yet.");
    } else {
      setPosts(data.reverse());
      setPostMessage("");
    }
  };
  useEffect(() => {
    handelGetUser();
    getData();
  }, [newPostCount]);

  const handelReset = (e) => {
    setTitle("");
    setContent("");
    setOpen(false);
  };
  const logOutUser = () => {
    dispatch(logout(userStatus.user));
    console.log(userStatus);
  };

  return (
    <div className=" dark:bg-gradient-to-br dark:from-slate-500 dark:to-slate-600">
      <ProfileBar />
      <div className="flex">
        <div
          className={`${
            windowWidth > 900
              ? "flex"
              : profileMenuOpen
              ? "fixed z-50"
              : "hidden"
          }`}
        >
          <section className="w-60 ml-8 mt-20">
            <div
              className={`${
                windowWidth > 900
                  ? "flex"
                  : profileMenuOpen
                  ? "mobile-profile-menu fixed"
                  : "hidden"
              } bg-white dark:bg-slate-400 p-2 flex flex-col gap-2 shadow-xl rounded-xl`}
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
                  <li
                    className="cursor-pointer hover:text-xl font-semibold"
                    onClick={() => navigate(`/profile/${id}/post/all`)}
                  >
                    All Posts
                  </li>
                  <li
                    className="cursor-pointer hover:text-xl font-semibold"
                    onClick={() => navigate(`/profile/settings`)}
                  >
                    Settings
                  </li>
                  <li
                    className="cursor-pointer hover:text-xl font-semibold"
                    onClick={() => logOutUser()}
                  >
                    Logout{"->"}
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
        <div className="flex flex-col">
          <div
            className={`${
              windowWidth > 900 ? "hidden" : profileMenuOpen ? "hidden" : "flex"
            } self-stretch ps-4 mt-20 mb-3 z-20`}
          >
            <button
              type="button"
              className="text-2xl"
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            >
              &#9776;
            </button>
          </div>
          <section className="w-full flex justify-center items-center">
            <div
              className={`${
                profileMenuOpen ? "mt-24" : ""
              } w-[80%] h-[250px] max-md:w-[98vw] max-lg:w-[90%] max-xsm:h-[200px] lg:mt-20 flex flex-col justify-start items-center bg-slate-300 relative shadow-2xl rounded-xl`}
            >
              <div className="h-20 bg-gray-400 self-stretch rounded-tl-xl rounded-tr-xl">
                {/* <img src="" alt="" /> */}
              </div>
              <div className="flex w-full max-xsm:gap-3 xsm:gap-5 sm:gap-5 p-2">
                <div className="max-xsm:h-[140px] xsm:h-[170px] sm:h-[180px] rounded-full max-xsm:w-[30%] xsm:w-[25%] sm:w-[20%] flex items-center">
                  <img
                    src={ProfileImage}
                    alt="Profile Image"
                    className="rounded-full"
                  />
                </div>
                <div className="w-[60%] min-h-20 self-stretch flex flex-col gap-1 justify-center text-black font-serif">
                  <h1 className="text-4xl font-bold max-xsm:text-xl max-sm:text-2xl">
                    {id}
                  </h1>
                  <h2>Silicon University</h2>
                  <p className="max-xsm:text-xs text-xs">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quia fugit enim possimus tempora
                  </p>
                  <div className="flex gap-4 justify-start text-white">
                    <button className="rounded-xl px-2 py-1 bg-blue-600">
                      Connect
                    </button>
                    <button className="rounded-xl px-2 py-1 bg-blue-600">
                      Message
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="body-section justify-evenly items-start flex gap-3 mt-3 mb-20">
            <section className="post-section min-w-[300px] max-xsm:w-[90vw] max-md:w-[80vw] md:w-[35rem] flex flex-col gap-5">
              <div className="w-full flex justify-between items-center">
                <button
                  type="button"
                  className="px-4 py-2 bg-blue-400 rounded-xl"
                  onClick={() => setOpen(!open)}
                >
                  Add Post
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-blue-400 rounded-xl"
                  onClick={() => navigate(`/profile/${id}/post/all`)}
                >
                  View Posts
                </button>
              </div>
              <div
                className={`${open ? "" : "hidden"} w-full h-62 border-2 p-3`}
              >
                <form onSubmit={(e) => handelSubmit(e)}>
                  <div className="flex flex-col gap-3">
                    <div className="w-full float-end">
                      <button type="button" onClick={(e) => handelReset(e)}>
                        ✖️
                      </button>
                    </div>
                    <label htmlFor="title">Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="border-2 rounded-xl"
                    />
                    <label htmlFor="content">Content</label>
                    <textarea
                      name="content"
                      id="content"
                      className="w-full h-20 border-2 rounded-xl"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    ></textarea>
                    <div className="w-full float-end">
                      <button
                        type="submit"
                        className=" rounded-xl px-4 py-2 bg-blue-600 text-white"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </form>
              </div>
              <div
                className={`${
                  postMessage ? "hidden" : ""
                } w-full max-h-[1000px] mt-5 flex flex-col gap-4`}
                style={{
                  overflowY: "scroll",
                  scrollBehavior: "smooth",
                  scrollbarWidth: "thin",
                }}
              >
                {posts.map((post, idx) => {
                  return <OtherPost key={idx} postDetails={post} />;
                })}
              </div>
              <div
                className={`${
                  postMessage ? "" : "hidden"
                } w-full min-h-12 bg-green-500 text-black`}
              >
                {postMessage}
              </div>
            </section>
            {/* <section className="advertise-section flex flex-col gap-5">
              <Advertise />
              <Advertise />
            </section> */}
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OtherProfile;
