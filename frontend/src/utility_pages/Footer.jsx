import React from 'react'

const Footer = () => {
  return (
    <div className="w-full h-65 bg-gray-700 text-white flex flex-col items-center justify-start gap-9 pt-6 pb-6">
      <h1 className="text-3xl">Contact Me</h1>
      <div className="flex gap-8 max-xsm:flex-col max-xsm:gap-2">
        <button className="px-3 py-1 text-white border-gray-200 border-2 rounded-lg hover:bg-white hover:text-black max-xsm:w-[300px]">
          LinkedIn
        </button>
        <button className="px-3 py-1 text-white border-gray-200 border-2 rounded-lg hover:bg-white hover:text-black max-xsm:w-[300px]">
          GitHub
        </button>
        <button className="px-3 py-1 text-white border-gray-200 border-2 rounded-lg hover:bg-white hover:text-black max-xsm:w-[300px]">
          Twitter
        </button>
      </div>
      <div className="flex gap-5 items-center max-sm:flex-col max-xsm:gap-2">
        <div>jagannathpadhi2006@gmail.com</div>
        <div>+91 7978243315</div>
        <div>Keonjhar, Odisha 758020</div>
      </div>
      <div className="mb-5 text-gray-400 text-center">
        &copy;@ 2025 Jagannath Padhi. All rights reserved.
      </div>
    </div>
  );
}

export default Footer