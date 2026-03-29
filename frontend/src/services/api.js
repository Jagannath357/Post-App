import axios from "axios";

// Because we set "proxy" in package.json to http://localhost:5000,
// we can call '/api/...'
// const api = axios.create({
//   baseURL: "/api",
//   timeout: 5000,
// });

// export const getCharts = () => api.get("/charts");
// export const addChart = (payload) => api.post("/charts", payload);
// export const getChartById = (id) => api.get(`/charts/${id}`);
// export const updateChart = (id, payload) => api.put(`/charts/${id}`, payload);
// export const deleteChart = (id) => api.delete(`/charts/${id}`);

const user = axios.create({
  baseURL: "/user",
  timeout: 5000,
});
export const getUserById = (id)=> user.get(`/${id}`);
export const getPost = (userId, postId) =>
  user.get(`/${userId}/post/${postId}`);
export const updatePost = (id, postid, title, content) =>
  user.put(`/${id}/post/${postid}`, {
    id: id,
    postid: postid,
    title: title,
    content: content,
  });
export const deletePost = (id, postid) => user.delete(`/${id}/post/${postid}`);
export const newComment = (id, postid, commentUserId, commentContent) =>
  user.post(`/${id}/post/${postid}/comment`, {
    commentUserId: commentUserId,
    commentContent: commentContent,
  });
export const updateLike = (id, likeId, postid) =>
  user.put(`/${id}/post/${postid}/like`, { likeUserId: likeId });

export const addSecondLike = (
  id,
  postid,
  commentUserId,
  commentId,
  likeUserId
) =>
  user.put(`/${id}/post/${postid}/comment/like`, {
    commentId: commentId,
    commentUserId: commentUserId,
    likeUserId: likeUserId,
  });

export const addSecondComment = (
  id,
  postid,
  commentUserId,
  commentId,
  secondCommentUserId,
  commentContent
) =>
  user.put(`/${id}/post/${postid}/comment/again`, {
    commentId: commentId,
    commentUserId: commentUserId,
    secondCommentUserId: secondCommentUserId,
    commentContent: commentContent,
  });

export const editUserDetails = (id, details) => user.put(`/${id}`, details);

// export const deleteLike = (id, postid) => user.delete(`/${id}/post/${postid}/like`);

export const getComments = (id, postid) => user.get(`${id}/post/${postid}/comment`);

export default user;
