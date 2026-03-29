import { data, useLocation, useNavigate, useParams } from "react-router-dom";
import ProfileImage from "../../assets/images/profile2.png";
import axios from "axios";
import {
  deletePost,
  getPost,
  newComment,
  updatePost,
  updateLike,
  addSecondComment,
  addSecondLike,
  getComments,
} from "../../services/api";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const OtherPost = ({ postDetails }) => {
  //const { id, title, content, postid } = postDetails;
  const [commentContent, setCommentContent] = useState("");
  const [commentError, setCommentError] = useState("");
  const [commentOpen, setCommentOpen] = useState(false);
  const [liked, setLiked] = useState(false);

  const navigate = useNavigate();

  // console.log("Post Details", postDetails);

  const id = postDetails.userId;
  const title = postDetails.title;
  const content = postDetails.content;
  const postid = postDetails.postId;
  const likes = postDetails.likes;
  //console.log(postid, "PostId");
  //const comments = postDetails.comments;

  const commentUserId = useParams().id;
  const likeId = useSelector((state) => state.statusReducer.user);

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
    setTimeout(() => {
      // console.log(commentsArr, "CommentsArr with more time out");
    }, 9000);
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
      console.log(res);
      console.log(data, "Ok Data");
      setCommentsCount((prev) => prev + 1);

      setCommentsArr([...commentsArr, data.post]);
      setCommentContent("");
      setTimeout(() => {
        console.log(commentsArr, "CommentArr with TimeOut");
      }, 7000);

      // commentsCount++;
    }
  };

  const toggleLike = async (e) => {
    console.log("Like Request");
    const res = await updateLike(id, likeId, postid);
    console.log(res, "Like Response");
    const data = await res.data;
    console.log(data, "Like Data");
    setLikesCount(data.post.likes.length);
    setLiked(!liked);
    // likesCount++;
  };

  // const getLikesAndCommentCount = () => {
  //   const lc = likes.length;
  //   const cc = comments.length;
  //   setLikesCount(lc);
  //   setCommentContent(cc);
  // };

  //  useEffect(()=>{
  //  getLikesAndCommentCount();
  // console.log(commentArr, "CommentArr On Every render");

  //   }, [postDetails]);
  return (
    <div className="flex flex-col max-w-[40rem] gap-3 ">
      <div className="max-w-[50rem] gap-4  rounded-xl bg-teal-400 dark:bg-slate-500">
        <div className="w-full min-h-20 flex items-center dark:text-gray-200">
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
          {/* <div className="w-1/6 h-12 flex justify-center items-center">
            <button
              type="button"
              onClick={() =>
                navigate(`/profile/${id}/post/${postid}`, { state: postData })
              }
            >
              🖋️
            </button>
          </div>
          <div className="w-1/6 h-12 flex justify-center items-center">
            <button type="button" onClick={() => removePost()}>
              ✖️
            </button>
          </div> */}
        </div>
        <div
          className="w-full min-h-28 bg-blue-100 dark:bg-gray-400 dark:text-white text-wrap"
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
                className="py-1 px-3 bg-blue-500 rounded-lg text-white"
              >
                Add
              </button>
            </div>
          </div>
        </form>
        <div
          className={`${
            commentsArr.length == 0 ? "border-none hidden" : ""
          } flex flex-col gap-3 border-2 rounded-xl p-2 w-full max-h-fit h-72`}
          style={{ overflowY: "scroll", scrollbarWidth: "none" }}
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

export default OtherPost;

// export const EditPost = () => {
//   const { id, postid } = useParams();
//   const [postData, setPostData] = useState({});
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   let initialTitle = "";
//   let initialContent = "";
//   const navigate = useNavigate();

//   const fetchPostData = async () => {
//     const response = await getPost(id, postid);
//     const post = response.data[0];
//     // console.log(response);
//     // console.log(post);

//     if (!post || response.status !== 201) {
//       setTitle("");
//       setContent("");
//     } else {
//       setTitle(post.title);
//       setContent(post.content);
//       initialTitle = post.title;
//       initialContent = post.content;
//     }
//   };
//   useEffect(() => {
//     fetchPostData();
//   }, []);

//   const handelSubmit = async (e) => {
//     e.preventDefault();

//     // console.log(title, content);

//     const response = await updatePost(id, postid, title, content);
//     const data = response.data;
//     console.log(response);
//     console.log(data, "UpdateData");

//     if (response.status !== 201) {
//       console.log("Error");
//     } else {
//       navigate(`/profile/${id}`);
//     }
//   };

//   const reSetAll = () => {
//     setTitle(initialTitle);
//     setContent(initialContent);
//   };

//   return (
//     <div className="w-dvw h-dvh flex flex-col justify-center items-center font-serif">
//       <h1 className="ps-3 text-2xl text-orange-600 font-bold mb-4 self-center">
//         Edit This Post
//       </h1>
//       <form onSubmit={handelSubmit} className="self-stretch xsm:self-center">
//         <div className="w-full flex flex-col gap-5 shadow-lg p-2 bg-green-400 rounded-xl xsm:w-[470px]">
//           <div className="headder w-full flex justify-between">
//             <button
//               type="button"
//               className="self-start px-2 py-1 border-2 bg-green-500 text-white"
//               onClick={() => reSetAll()}
//             >
//               &#x21bb;
//             </button>
//             <button
//               type="button"
//               className="px-3 py-1 rounded-lg"
//               onClick={() => navigate(`/profile/${id}`)}
//             >
//               &#x2716;
//             </button>
//           </div>
//           <div className="">
//             <label htmlFor="title">Title : </label>
//             <input
//               type="text"
//               name="title"
//               id="title"
//               className="border-2"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//             />
//           </div>
//           <div>
//             <label htmlFor="title">Content : </label>
//             <textarea
//               type="text"
//               name="title"
//               id="title"
//               className="w-full min-h-36 border-2"
//               value={content}
//               onChange={(e) => setContent(e.target.value)}
//             />
//           </div>
//           <div className="flex gap-5 items-center">
//             <button
//               type="submit"
//               className="py-2 px-4 bg-blue-500 text-white rounded-xl"
//             >
//               Change
//             </button>
//             <button
//               type="button"
//               className="py-2 px-4 bg-gray-500 text-white rounded-xl"
//               onClick={() => navigate(`/profile/${id}`)}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

export const CommentCard = ({ commentData, postUserId, postid }) => {
  const navigate = useNavigate();

  // console.log(commentData, "Comment Data from Comment Card",
  // postUserId, "PostUserId", postid, "PostId");

  const [secondCommentOpen, setSecondCommentOpen] = useState(false);
  const [secondCommentArr, setSecondCommentArr] = useState([
    ...commentData.secondComment,
  ]);
  const [secondCommentText, setSecondCommentText] = useState("");
  const [secondCommentCount, setSecondCommentCount] = useState(
    commentData.secondComment.length
  );
  const [secondLIkeArr, setSecondLikeArr] = useState([
    ...commentData.secondLike,
  ]);
  const [secondLIkeCount, setSecondLikeCount] = useState(
    commentData.secondLike.length
  );

  const commentUserId = commentData.commentUserId;
  const commentId = commentData.commentId;
  const secondCommentUserId = useParams().id;

  const againComment = async (e) => {
    e.preventDefault();
    // console.log("Second Comment");

    const res = await addSecondComment(
      postUserId,
      postid,
      commentUserId,
      commentId,
      secondCommentUserId,
      secondCommentText
    );
    // console.log(res, "New Comment Response");
    const data = res.data;
    // console.log(data, "New Comment Response Data");
    setSecondCommentArr([...secondCommentArr, data.info.secondComment]);
    setSecondCommentText("");
  };
  const againLike = async () => {
    // console.log("Second Like");

    const res = await addSecondLike(
      postUserId,
      postid,
      commentUserId,
      commentId,
      secondCommentUserId
    );
    // console.log(res, "New Comment Response");
    const data = res.data;
    // console.log(data, "New Second like Data");
    setSecondLikeArr(data.comment.secondLike);
    setSecondLikeCount(data.comment.secondLike.length);
  };
  return (
    <div className="bg-blue-400 flex flex-col gap-1 max-w-[90%] p-2 rounded-xl">
      <div className="flex gap-3">
        <div className="">
          <img
            src={ProfileImage}
            alt="Profile Image"
            className="h-10 rounded-xl"
          />
        </div>
        <div className="flex flex-col">
          <h2
            className="text-[0.9rem] cursor-pointer"
            onClick={() => navigate(`/profile/${commentUserId}`)}
          >
            {commentUserId}
          </h2>
          <h3 className="text-[0.7rem]">{"Silicon University"}</h3>
        </div>
      </div>
      <hr className="w-full border-black" />
      <div className="max-w-full">
        <p
          className="text-xs w-full p-2 text-wrap"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {commentData.commentText}
        </p>
      </div>
      <div className="w-full flex gap-2">
        <button
          className="w-1/3 text-xs py-1 px-2 rounded-lg border-2"
          onClick={() => againLike()}
        >
          👍{" "}
          <span>
            {"("} {secondLIkeCount} {")"}
          </span>
        </button>
        <button
          className="w-2/4 text-xs py-1 px-2 rounded-lg border-2"
          onClick={() => setSecondCommentOpen(!secondCommentOpen)}
        >
          Comment {"(" + secondCommentArr.length + ")"}
        </button>
      </div>
      <div className={`${secondCommentOpen ? "" : "hidden"}`}>
        <div className="w-full my-2">
          <form onSubmit={(e) => againComment(e)}>
            <div className="flex gap-2">
              <textarea
                name="secondcomment"
                id="secondcomment"
                value={secondCommentText}
                onChange={(e) => setSecondCommentText(e.target.value)}
                className="flex-grow border-2 rounded-lg max-h-7 resize-none"
              ></textarea>
              <button className="py-1 px-2 rounded-lg bg-blue-500 text-white">
                Add
              </button>
            </div>
          </form>
        </div>
        <div
          className="w-full flex flex-col gap-2 ps-10 min-h-0 max-h-60"
          style={{ overflowY: "scroll", scrollbarWidth: "none" }}
        >
          {secondCommentArr.reverse().map((secondUserComment, idx) => {
            return (
              <>
                <SecondCommentCard
                  key={idx}
                  secondCommentData={secondUserComment}
                  postid={postid}
                />
                <hr className="border-gray-500" />
              </>
            );
          })}
          {/* <secondCommentCard SecondCommentData={} /> */}
        </div>
      </div>
    </div>
  );
};

const SecondCommentCard = ({ secondCommentData }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col bg-green-400 dark:bg-gray-400 p-2 rounded-xl">
      <div className="text-xs">
        <h1
          className=" cursor-pointer"
          onClick={() => navigate(`/profile/${secondCommentData.userId}`)}
        >
          {secondCommentData.userId}
        </h1>
      </div>
      <div>
        <p>{secondCommentData.commentText}</p>
      </div>
    </div>
  );
};
