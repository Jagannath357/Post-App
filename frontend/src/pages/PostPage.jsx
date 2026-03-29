import React, { useEffect, useState } from "react";
import Footer from "../utility_pages/Footer";
import ProfileImage from "../assets/images/profile2.png";
import Post from "./profile/Post";
import Advertise from "./profile/Advertise";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProfileBar from "../utility_pages/ProfileBar";
import PostComponent from "./PostComponent";
import { useSelector } from "react-redux";
const PostPage = () => {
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
  const id = useSelector(state=>state.statusReducer.user);

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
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

  //   const handelSubmit = async (e) => {
  //     e.preventDefault();
  //     console.log(e.target);
  //     if (title !== "" || title !== null || content !== "" || content !== null) {
  //       const response = await fetch(`http://localhost:5000/user/${id}/post`, {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           title: title,
  //           content: content,
  //         }),
  //       });
  //       console.log(response);
  //       const data = await response.json();
  //       console.log(data.data, "Post Created");
  //       console.log(title, content);
  //       //setPosts((prev)=>prev.concat(data));
  //       setNewPostCount((prev) => prev + 1);
  //       handelReset();
  //     } else {
  //       console.log("Form is Empty!");
  //     }
  //   };

  const handelGetUser = async () => {
    const res = await fetch(`http://localhost:5000/user/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const us = await res.json();
    // console.log(res);
    // console.log(us);
    setUser(us);
  };

  const getData = async () => {
    // console.log(id);
    const response = await fetch(`http://localhost:5000/user/post`, {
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
  // console.log(posts, "Posts form PostPage");

  return (
    <div className="dark:bg-gray-700">
      <ProfileBar />
      <div
        className={`${
          windowWidth > 900 ? "hidden" : profileMenuOpen ? "hidden" : "flex"
        } self-stretch ps-4 mt-20 z-20`}
      >
        <button
          type="button"
          className="text-2xl"
          onClick={() => setProfileMenuOpen(!profileMenuOpen)}
        >
          &#9776;
        </button>
      </div>
      <div className={`flex justify-center lg:justify-start lg:gap-20 xl:gap-24 xxl:gap-36`}>
        <div
          className={`${
            windowWidth > 900 ? "flex" : profileMenuOpen ? "fixed" : "hidden"
          } `}
        >
          <section className="w-60 ml-8 mt-24">
            <div
              className={`${
                windowWidth > 900
                  ? "flex"
                  : profileMenuOpen
                  ? "mobile-profile-menu fixed"
                  : "hidden"
              } bg-white dark:bg-slate-800 dark:text-white p-2 self-start flex flex-col gap-2 shadow-xl rounded-xl`}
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
                    <h1 className="text-xl font-semibold my-1">{id}</h1>
                    <h3 className="text-sm">Silicon University</h3>
                  </div>
                </div>
              </Link>

              <hr className="border-black dark:border-gray-500 h-[1.5px]" />
              <div className="ps-2 pt-2 flex flex-col items-center">
                <p className="text-sm">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni
                  tempore ipsam sint minima dolor consequatur at dolorem
                </p>
                <ul className="text-md mt-5 self-stretch flex flex-col gap-2">
                  <li onClick={()=> navigate("/profile/search")}>Search People</li>
                  <li>Groups</li>
                  <li>Newsletters</li>
                  <li>Profile views</li>
                  <li>Post impressions</li>
                  <li>Events</li>
                </ul>
                <div className="self-stretch w-full flex gap-2 my-2">
                  {"<-- **"}
                  <hr className="w-1/2 border-black dark:border-white text-center my-3" />
                  {"** -->"}
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="flex items-center justify-center">
          <section
            className={`${
              windowWidth > 900 ? "mt-20" : profileMenuOpen ? "mt-20" : ""
            } body-section flex items-center justify-center gap-20 mb-20`}
          >
            <section className="post-section min-w-[300px] max-xsm:w-[90vw] max-md:w-[80vw] md:w-[32rem] lg:w-[30rem] flex flex-col gap-5">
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
                  return <PostComponent key={idx} postDetails={post} />;
                })}
              </div>
              <div
                className={`${
                  postMessage ? "" : "hidden"
                } w-full min-h-12 bg-green-500 text-black mt-8`}
              >
                {postMessage}
              </div>
            </section>
            {/* <section className="advertise-section flex flex-col gap-5 mt-8">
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

export default PostPage;
