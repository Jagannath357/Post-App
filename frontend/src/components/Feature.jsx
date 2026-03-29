import React from "react";
import FeatureCard from "./FeatureCard";

const Feature = () => {
  const data = [
    {
      heading: "Real-time Updates",
      content:
        "Connect your data sources and watch your charts update automatically as new data comes in.",
    },
    {
      heading: "Easy Sharing",
      content:
        "Share your charts with team members, embed them in presentations, or export as high-quality images.",
    },
    {
      heading: "Chart with friends",
      content:
        "Chart with your friends and grow your connection.",
    },
  ];
  return (
    <div className="w-[80vw] h-fit pt-5 pb-5 flex flex-col gap-10 justify-center items-center">
      <div className="flex flex-col gap-5 justify-center items-center">
        <h1 className="text-4xl text-blue-700 font-semibold dark:text-orange-400">Feature</h1>
        <p className="dark:text-gray-300">Here are some of the Features of this Website.</p>
      </div>
      <div className="flex flex-wrap gap-10 justify-center items-center max-sm:gap-3">
        {data.map((ele, idx) => {
          return <FeatureCard key={idx} data={ele} />;
        })}
      </div>
    </div>
  );
};

export default Feature;
