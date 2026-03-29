import React, { useEffect, useState } from "react";
import ProfileImage from "../../assets/images/profile2.png";
import { data, Link, useParams } from "react-router-dom";
import Post from "./Post";
import Footer from "../../utility_pages/Footer";
import ProfileBar from "../../utility_pages/ProfileBar";
const AllPosts = () => {
  const [posts, setPosts] = useState([]);
  const [titles, setTitles] = useState([""]);
  const [postMessage, setPostMessage] = useState("");
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  
  const { id } = useParams();

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  function updateWidth() {
    setWindowWidth(window.innerWidth);
    console.log(windowWidth);
    if (windowWidth > 600) {
      console.log(">600px");
    } else {
      console.log("<600px");
    }
  }
  window.addEventListener("resize", updateWidth);


  const getAllPosts = async () => {
    const response = await fetch(`http://localhost:5000/user/${id}/post`, {
      method: "GET",
    });
    console.log(response);
    const data = await response.json();
    console.log(data, "data");

    if (data.length === 0 || !response.ok) {
      setPostMessage("No Post added Yet.");
    } else {
      setPosts(...posts, data);
      const newArr = data.map((post) => post.title);
      setTitles(newArr);
      setPostMessage("");
    }    
  };

  

  useEffect(() => {
    getAllPosts();
  }, []);

  return (
    <div className="flex flex-col">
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
      <div
        className={`flex ${
          windowWidth > 900 ? "justify-start gap-20" : "justify-center"
        } gap-30`}
      >
        <section
          className={`${
            windowWidth > 900 ? "flex" : profileMenuOpen ? "fixed" : "hidden"
          } max-w-72 ml-8 mt-28 z-40`}
        >
          <div
            className={`${
              windowWidth > 900
                ? "flex"
                : profileMenuOpen
                ? "mobile-profile-menu fixed"
                : "hidden"
            } border-4 p-2 bg-white flex flex-col gap-2 shadow-xl rounded-xl h-[75vh]`}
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
            <Link to={`http://localhost:3000/profile/${id}`}>
              <div className="flex">
                <div>
                  <img
                    src={ProfileImage}
                    alt="Profile Image"
                    className="h-12 rounded-full"
                  />
                </div>
                <div className="w-2/3 ps-5">
                  <h1 className="text-lg font-semibold">{id}</h1>
                  <h3 className="text-sm">Silicon University</h3>
                </div>
              </div>
            </Link>

            <div>
              <p className="font-serif p-2">See Your all Post titles here.</p>
            </div>
            <div className="w-full ">
              <h2 className="text-xl font-semibold">All Titles</h2>
              <ul
                className={`${
                  postMessage ? "hidden" : ""
                } mt-2 text-lg list-disc ps-7 max-h-72`}
                style={{
                  overflowY: "scroll",
                  scrollBehavior: "smooth",
                  scrollbarWidth: "none",
                }}
              >
                {titles.map((title, idx) => {
                  return <li key={idx}>{title}</li>;
                })}
              </ul>
              <div
                className={`${
                  postMessage ? "" : "hidden"
                } w-full min-h-12 mt-3 text-center p-3 bg-green-500 text-black`}
              >
                No titles Added Yet
              </div>
            </div>
          </div>
        </section>
        <section
          className={`flex ${
            windowWidth > 900 ? "mt-28" : profileMenuOpen ? "mt-28" : ""
          } flex flex-col gap-8`}
        >
          <div>
            <h1 className="text-2xl font-semibold">All Posts</h1>
          </div>
          <div
            className={`min-w-[300px] max-xsm:w-[90vw] max-md:w-[80vw] md:w-[35rem] `}
          >
            <div
              className={`${
                postMessage ? "hidden" : ""
              } w-full max-h-[1000px] flex flex-col gap-4`}
              style={{
                overflowY: "scroll",
                scrollBehavior: "smooth",
                scrollbarWidth: "thin",
              }}
            >
              {[...posts].reverse().map((post, idx) => {
                return <Post key={idx} postDetails={post} />;
              })}
            </div>
            <div
              className={`${
                postMessage ? "" : "hidden"
              } w-full min-h-12 text-center p-3 bg-green-500 text-black`}
            >
              {postMessage}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default AllPosts;
