import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
const CheckUser = ({children}) => {
  const navigate = useNavigate();
  const status = useSelector(state=> state.statusReducer.status);
  // const checkUserStatus = () => {
  //   if (status === "logged-out") {
  //     console.log(status);
  //     navigate(`/login`);
  //   }
  // }

  useEffect(() => {
    // checkUserStatus();
    if (status === "logged-out") {
      console.log(status);
      navigate(`/login`);
    }

  }, [status])
  
  return (
    children
  )
}

export default CheckUser;