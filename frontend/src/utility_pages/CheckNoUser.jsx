import React from 'react'
import { useParams } from 'react-router-dom'

const CheckNoUser = ({children}) => {
    const {id} = useParams().id;
  return (
    children
  )
}

export default CheckNoUser