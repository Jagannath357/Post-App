import mongoose from "mongoose";
import AutoIncrementFactory from "mongoose-sequence";

const likeSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    likedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);
const commentLike = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    likedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);
const commentComment = new mongoose.Schema({
  userId: { type: String, required: true },
  commentText: { type: String, required: true, trim: true },
  commentedAt: { type: Date, default: Date.now },
});
const commentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  postId: {type: Number, default: 0},
  commentId: { type: Number, default: 0 },
  commentUserId: {type: String, require: true},
  commentText: { type: String, required: true, trim: true },
  secondComment: { type: [commentComment], default: [] },
  secondLike: { type: [commentLike], default: [] },
  commentedAt: { type: Date, default: Date.now },
});

const postSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  postId: { type: Number, default: 0 },
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  postedAt: { type: Date, default: Date.now },
  likes: { type: [likeSchema], default: [] },
  // comments: { type: [commentSchema], default: [] },
});

const AutoIncrement = AutoIncrementFactory(mongoose);
postSchema.plugin(AutoIncrement, { inc_field: "postId" });
commentSchema.plugin(AutoIncrement, { inc_field: "commentId" });

const Comment = mongoose.model("Comment", commentSchema);
const Post = mongoose.model("Post", postSchema);
export { Comment, Post };
