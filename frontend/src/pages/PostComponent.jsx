import { useLocation, useNavigate, useParams } from "react-router-dom";
import ProfileImage from "../assets/images/profile2.png";
import axios from "axios";
import {
  deletePost,
  getPost,
  newComment,
  updatePost,
  updateLike,
  getComments,
} from "../services/api";
import { useEffect, useState } from "react";

import { EditPost, CommentCard } from "./profile/Post";
import { useSelector } from "react-redux";

const PostComponent = ({ postDetails }) => {
  //const { id, title, content, postid } = postDetails;
  const [commentContent, setCommentContent] = useState("");
  const [commentError, setCommentError] = useState("");
  const [commentOpen, setCommentOpen] = useState(false);
  const [liked, setLiked] = useState(false);

  const navigate = useNavigate();

  //console.log("Post Details", postDetails);
  const id = postDetails.userId;
  const title = postDetails.title;
  const content = postDetails.content;
  const postid = postDetails.postId;
  const likes = postDetails.likes;
  //const comments = postDetails.comments;

  const commentUserId = useParams().id;
  const likeId = useSelector(state=>state.statusReducer.user);
  // console.log(commentUserId, likeId, "Data from Post when rendered");

  const [commentsArr, setCommentsArr] = useState([]);
  const [commentsCount, setCommentsCount] = useState(0);
  const [likesCount, setLikesCount] = useState(likes.length);

  const postData = {
    id: "id",
    title: "title",
    content: "content",
    postid: "postid",
  };

  //   const removePost = async () => {
  //     try {
  //       const response = await deletePost(id, postid);
  //       const data = response.data;
  //       navigate(`/profile/${id}`);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  // console.log(id);
  // console.log(postid);
  const commentData = async () => {
    const response = await getComments(id, postid);
    const comment = response.data.comment;
    if (!comment) console.log("error");
    // console.log(comment, "Response.Data");
    setCommentsArr(comment);
    setCommentsCount(comment.length);
  };
  useEffect(() => {
    commentData();
  }, []);

  const addComment = async (e) => {
    e.preventDefault();
    // console.log(commentsArr, "CommentArr");
    if (!commentContent) {
      setCommentError("Comment can't be empty!");
      return;
    } else {
      const res = await newComment(id, postid, commentUserId, commentContent);

      const data = await res.data;
      // console.log(res);
      // console.log(data, "Ok Data");
      setCommentsCount((prev) => prev + 1);

      setCommentsArr([...commentsArr, data.post]);
      setCommentContent("");
      setTimeout(() => {
        // console.log(commentsArr, "CommentArr with TimeOut");
      }, 7000);

      // commentsCount++;
    }
  };

  const toggleLike = async (e) => {
    const res = await updateLike(id, likeId, postid);
    const data = await res.data;
    setLikesCount(data.post.likes.length);
    setLiked(!liked);
  };
  return (
    <div className="flex flex-col max-w-[40rem] gap-3">
      <div className="max-w-[50rem] gap-4  rounded-xl bg-teal-400 dark:bg-slate-800 dark:text-white">
        <div className="w-full min-h-20 flex items-center">
          <div className="w-1/6 h-7 flex justify-center items-center">
            <img
              src={ProfileImage}
              alt="Profile Image"
              className="h-12 rounded-full"
            />
          </div>
          <div className="w-5/6 flex flex-col">
            <h2 className="text-lg">{title}</h2>
            <div
              className="text-sm cursor-pointer"
              onClick={() => navigate(`/profile/${id}`)}
            >
              {id}
            </div>
          </div>
        </div>
        <div
          className="w-full min-h-28 bg-blue-100 dark:bg-gray-600 dark:text-white text-wrap p-1 ps-2"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {content}
        </div>
        <div className="w-full h-12 flex justify-between">
          <button
            type="button"
            className="w-1/2 border-r"
            onClick={(e) => toggleLike(e)}
          >
            👍{" "}
            <span>
              {"("}
              {likesCount}
              {")"}
            </span>
          </button>
          <button
            type="button"
            className="w-1/2"
            onClick={() => setCommentOpen(!commentOpen)}
          >
            💬Comment{" "}
            <span>
              {"("}
              {commentsCount}
              {")"}
            </span>
          </button>
        </div>
      </div>
      <div
        className={`${
          commentOpen ? " max-w-full flex flex-col gap-3" : "hidden"
        }`}
      >
        <form onSubmit={addComment}>
          <div className="flex flex-col gap-3">
            <textarea
              name="comment"
              id="comment"
              className="resize-none border-4 p-1 h-16 rounded-lg"
              placeholder="Write a comment"
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
            ></textarea>
            <div>
              <button
                type="submit"
                className="py-1 px-3 bg-blue-500 rounded-lg"
              >
                Add
              </button>
            </div>
          </div>
        </form>
        <div
          className={`${
            commentsArr.length == 0 ? "border-none hidden" : ""
          } flex flex-col gap-3 shadow-xl rounded-xl p-2 w-full border-4 min-h-0 max-h-52`}
          style={{ overflowY: "scroll" }}
        >
          {[...commentsArr].reverse().map((comment, idx) => {
            return (
              <CommentCard
                key={idx}
                commentData={comment}
                postUserId={id}
                postid={postid}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PostComponent;
