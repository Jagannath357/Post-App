import express from "express";
import {
  addUser,
  getUsers,
  getUserById,
  getSingleUser,
  updateUser,
} from "../controllers/userController.js";
import {
  addPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  addComment,
  getAllUserPosts,
  updateLike,
  againLike,
  againComment,
  getComments,
} from "../controllers/postController.js";
const router = express.Router();

router.route("/").get(getUsers).post(addUser);
router.route("/post").get(getAllUserPosts);
router.route("/:id").post(getUserById).get(getSingleUser).put(updateUser);
router.route("/:id/post").get(getPosts).post(addPost);
router
  .route("/:id/post/:postid")
  .get(getPostById)
  .put(updatePost)
  .delete(deletePost);
router.route("/:id/post/:postid/comment").post(addComment).get(getComments);
router.route("/:id/post/:postid/like").put(updateLike);
router.route("/:id/post/:postid/comment/like").put(againLike);
router.route("/:id/post/:postid/comment/again").put(againComment);

//.put(updatePost)
//.delete(deletePost);

export default router;
