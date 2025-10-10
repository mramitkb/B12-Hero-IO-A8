import React from "react";
import downloadImg from "../assets/images/download.png";
import ratingImg from "../assets/images/ratings.png";
import { removeDataFromDB } from "../Utility/addToDB";

const MyInstallation = ({app}) => {
    const {id, image, title, downloads, ratingAvg, size} = app;
  
    const handleUninstall = (id) => {
      removeDataFromDB(id);

    }
  return (
    <div>
      <div className="flex items-center justify-between bg-white p-5 mt-5 rounded-xl">
        <div className="flex items-center gap-5">
          <div className="">
            <img
              className="w-16"
              src={image}
              alt=""
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-medium">
              {title}
            </h1>
            <div>
              <div className="flex items-center justify-between gap-3 md:gap-4">
                <div className="flex items-center justify-center gap-2">
                  <img className="w-4" src={downloadImg} alt="" />
                  <p className=" text-[#00D390]">{downloads}M</p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <img className="w-4" src={ratingImg} alt="" />
                  <p className=" text-[#FF8811]">{ratingAvg}</p>
                </div>
                <p>{size}MB</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <button onClick={() => handleUninstall(id)} className="bg-[#00D390] text-white text-sm md:text-lg font-semibold mt-3 py-1 px-2 rounded-lg cursor-pointer">
            Uninstall
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyInstallation;
