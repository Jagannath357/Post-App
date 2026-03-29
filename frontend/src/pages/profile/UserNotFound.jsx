import React from 'react'
import { useLocation } from 'react-router-dom';

const UserNotFound = () => {
    const location = useLocation();
    const data = location.state;
    console.log(data);
    const goBack = () => {
        console.log("hello");
    }
  return (
    <div className='text-xl p-5 w-screen h-screen dark:text-white dark:bg-slate-600'>
      <p>No User found with user ID : {data.user}</p>
      <p>Status : {data.status}</p>
      {/* <button onClick={() => goBack()} className='bg-blue-500 rounded-xl px-3 py-1 mt-4'>Go Back</button> */}
    </div>
  );
}

export default UserNotFound;