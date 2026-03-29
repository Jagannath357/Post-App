import { response } from "express";
import { Post, Comment } from "../models/PostModel.js";

export const getAllUserPosts = async (req, res, next) => {
  try {
    const data = await Post.find();
    if (!data) return res.status(400).json({ message: "No Post Added Yet" });

    return res.status(201).json(data);
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getPosts = async (req, res) => {
  try {
    const { id } = req.params;
    const posts = await Post.find({ userId: id });
    if (posts.length === 0 || !posts)
      res.status(400).json({ message: "No Post Added Yet." });
    res.status(201).json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { id, postid } = req.params;
    const post = await Post.find({ userId: id, postId: postid });
    // const post = await Post.find({ $and: [{ id: userid }, { postid: pid }] });
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;
    const newPost = new Post({
      userId: id,
      title: title,
      content: content,
    });
    const data = await newPost.save();
    if (!data) res.status(400).json({ message: "Some Error." });
    res.status(201).json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
    next(err);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const { id, postid, title, content } = req.body;

    const data = await Post.findOneAndUpdate(
      { userId: id, postId: postid },
      { $set: { title: title, content: content } }
    );
    if (!data) res.status(400).json({ message: "Message can't be Updated." });

    res.status(201).json(data);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const { id, postid } = req.params;
    const response = await Post.findOneAndDelete({
      userId: id,
      postId: postid,
    });
    if (!response) res.status(400).json({ message: "Post Not Found" });
    res.status(201).json(response);
  } catch (error) {
    console.log(error);
  }
};

export const addComment = async (req, res, next) => {
  try {
    const { id, postid } = req.params;
    const { commentUserId, commentContent } = req.body;

    // const post = await Post.findOne({ userId: id, postid: postid });
    // if (!post) {
    //   return res.status(404).json({ message: "Post not found" });
    // }
    //const CommentSubdocument = Post.schema.path("comments").caster;

    // 2. CREATE a new Mongoose subdocument instance
    // const newComment = CommentSubdocument({
    //   userId: commentUserId,
    //   commentText: commentContent,
    // });

    // const newComment = post.comments.create({
    //   userId: commentUserId,
    //   commentText: commentContent,
    // });
    // post.comments.push(newComment);
    // const updatedPost = await post.save();

    // const newComment = {
    //   userId: commentUserId,
    //   commentText: commentContent,
    // };

    const newComment = new Comment({
      userId: id,
      postId: postid,
      commentText: commentContent,
      commentUserId: commentUserId,
    });

    const data = await newComment.save();
    if (!data) res.status(400).json({ message: "Comment Error!" });
    // const data = await Post.findOneAndUpdate(
    //   { userId: id, postid: postid },
    //   { $push: { comments: newComment } },
    //   { new: true }
    // );

    //console.log(data, "new Comment Data");

    res.status(201).json({
      message: "Comment added successfully with auto-incremented ID.",
      post: data,
    });
  } catch (error) {
    res.json({
      message: "Internal Server error. Comment can't be added.",
      postError: error,
    });
    console.log(error);
  }
};

export const updateLike = async (req, res, next) => {
  try {
    const { id, postid } = req.params;
    const { likeUserId } = req.body;

    const post = await Post.findOne({ userId: id, postId: postid });
    console.log(post, "post find");

    if (!post) return res.status(404).json({ message: "Post not found" });
    const hasLiked = post.likes.some((like) => like.userId === likeUserId);
    console.log(hasLiked, "hasLiked");

    let message;
    let updatedPost;
    if (hasLiked) {
      updatedPost = await Post.findOneAndUpdate(
        { userId: id, postId: postid },
        { $pull: { likes: { userId: likeUserId } } },
        { new: true }
      );
      message = "Post unliked successfully";
    } else {
      const newLike = {
        userId: likeUserId,
      };
      updatedPost = await Post.findOneAndUpdate(
        { userId: id, postId: postid },
        { $push: { likes: newLike } },
        { new: true }
      );
      message = "Post liked successfully";
    }
    console.log(message, "Updated Post Message");
    res.status(200).json({
      message: message,
      post: updatedPost,
    });
    console.log(updatedPost, "Updated Post");
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server error. Like can't be added." });
    console.log(error);
    return next(error);
  }
};

export const againLike = async (req, res, next) => {
  try {
    const { id, postid } = req.params;

    const { commentId, commentUserId, likeUserId } = req.body;

    // const post = await Post.findOne({ userId: id, postid: postid });
    // console.log(post, "post find");

    const comment = await Comment.findOne({
      userId: id,
      postId: postid,
      commentId: commentId,
    });
    console.log(comment, "Comment");

    if (!comment) return res.status(404).json({ message: "Comment not found" });
    // const targetComment = post.comments.find(
    //   (comment) =>
    //     comment.userId === commentUserId && comment.commentId === commentId
    // );

    const hasLiked = comment.secondLike.some(
      (like) => like.userId === likeUserId
    );
    console.log(hasLiked, "hasLiked");

    let message;
    let updatedPost;

    // const query = {
    //   userId: id, // Post owner's ID
    //   postId: postid, // Post's sequential ID
    //   "comments.commentId": commentId, // Ensure the comment is found
    //   "comments.userId": commentUserId, // And the user ID matches
    // };
    const query = {
      userId: id, // Post owner's ID
      postId: postid, // Post's sequential ID
      // "comments.commentId": commentId, // Ensure the comment is found
      // "comments.userId": commentUserId, // And the user ID matches
      commentId: commentId,
    };
    if (hasLiked) {
      updatedPost = await Comment.findOneAndUpdate(
        query,
        { $pull: { secondLike: { userId: likeUserId } } },
        { new: true }
      );
      message = "Post unliked successfully";
    } else {
      const newLike = {
        userId: likeUserId,
      };
      updatedPost = await Comment.findOneAndUpdate(
        query,
        {
          $push: {
            secondLike: newLike,
          },
        },
        { new: true }
      );
      message = "Post liked successfully";
    }
    console.log(message, "Updated Post Message");
    res.status(200).json({
      message: message,
      comment: updatedPost,
    });
    console.log(updatedPost, "Updated Post");
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server error. Like can't be added." });
    console.log(error);
    //return next(error);
  }
};

export const againComment = async (req, res, next) => {
  try {
    const { id, postid } = req.params;
    const { commentUserId, commentId, secondCommentUserId, commentContent } =
      req.body;

    const newComment = {
      userId: secondCommentUserId,
      commentText: commentContent,
    };

    const query = {
      userId: id, // Post owner's ID
      postId: postid, // Post's sequential ID
      // "comments.commentId": commentId, // Ensure the comment is found
      // "comments.userId": commentUserId, // And the user ID matches
      commentId: commentId,
    };

    const data = await Comment.findOneAndUpdate(
      query,
      {
        $push: {
          secondComment: newComment,
        },
      },
      { new: true }
    );

    console.log(data, "new Comment Data");
    if (!data) res.status(400).json({ message: "Post not found" });

    res.status(201).json({
      message: "Comment added Succefullay",
      info: data,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server error. Comment can't be added." });
    console.log(error);
  }
};

export const getComments = async (req, res, next) => {
  const { id, postid } = req.params;
  const data = await Comment.find({ userId: id, postId: postid });
  if (!data) return res.status(400).json({ message: "No comment added yet" });
  res.status(201).json({ comment: data });
};
