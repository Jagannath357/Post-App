import React from "react";
import ProfileImage from "../../assets/images/profile.jpg";
const Advertise = () => {
  return (
    <div className="max-w-[16rem] gap-4 border-4 rounded-xl">
      <div className="w-full min-h-20 flex items-center">
        <div className="w-1/6 h-7 flex justify-center items-center">
          <img
            src={ProfileImage}
            className="h-12 rounded-full"
          />
        </div>
        <div className="w-5/6 flex flex-col">
          <h2 className="text-lg">This is a Heading</h2>
          <div className="text-sm">Jagannath Padhi</div>
        </div>
      </div>
      <div className="w-full min-h-40 bg-green-300">
        hy this is jagganath padhi
      </div>
      {/* <div className="w-full h-12 flex justify-between">
        <button type="button" className="w-1/2 border">
          👍
        </button>
        <button type="button" className="w-1/2 border">
          💬Comment
        </button>
      </div> */}
    </div>
  );
};

export default Advertise;
