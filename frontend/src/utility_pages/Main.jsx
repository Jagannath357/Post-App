import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import SignUp from "../pages/SignUp";
import Home from '../pages/Home';
import Settings from '../pages/profile/Settings';
import AllPosts from '../pages/profile/AllPosts';
import PostPage from '../pages/PostPage';
import { EditPost } from '../pages/profile/Post';
import CheckUser from './CheckUser';
import OtherProfile from '../pages/profile/OtherProfile';
import Profile from "../pages/profile/Profile";
import Dashboard from '../pages/profile/Dashboard';
import CheckNoUser from './CheckNoUser';
import UserNotFound from '../pages/profile/UserNotFound';
import EditProfile from '../pages/profile/EditProfile';
import SearchProfile from '../pages/profile/SearchProfile';

const Main = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/profile" element={<CheckUser><Profile /></CheckUser>} />
      <Route path="/profile/edit" element={<CheckUser><EditProfile /></CheckUser>} />
      <Route path="/profile/error" element={<UserNotFound />} />
      <Route path="/profile/search" element={<SearchProfile />} />
      <Route path="/profile/dashboard" element={<CheckUser><Dashboard /></CheckUser>} />
      <Route path="/profile/settings" element={<CheckUser><Settings /></CheckUser>} />
      <Route path="/profile/:id" element={<CheckUser><OtherProfile /></CheckUser>} />
      <Route path="/post" element={<CheckUser><PostPage /></CheckUser>} />
      <Route path="/profile/:id/post/all" element={<CheckUser><AllPosts /></CheckUser>} />
      <Route path="/profile/:id/post/:postid" element={<CheckUser><EditPost /></CheckUser>} />
    </Routes>
  );
}

export default Main;