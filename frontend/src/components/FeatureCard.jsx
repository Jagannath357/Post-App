import React from 'react'

const FeatureCard = ({data}) => {
  return (
    <div className="w-72 h-36 bg-green-400 dark:bg-gray-400 flex flex-col rounded-2xl items-center justify-center hover:translate-y-[-10px] hover:shadow-2xl">
      <h1 className='text-lg text-blue-800 p-2'>{data.heading}</h1>
      <hr style={{width: "100%" ,border: "0.5px solid gray"}} />
      <p className='text-white p-2'>{data.content}</p>
    </div>
  );
}

export default FeatureCard;