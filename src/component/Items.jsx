import { useState } from "react";
import { IoFastFoodOutline } from "react-icons/io5"; //1
import { GiGroundSprout } from "react-icons/gi"; // 0
import { RiDrinks2Line } from "react-icons/ri"; //2
import { GiShinyApple } from "react-icons/gi"; //3
import { GiWrappedSweet } from "react-icons/gi"; //4
import { LiaPasteSolid } from "react-icons/lia"; //5
import { TbHorseToy } from "react-icons/tb"; //6
import { LiaCapsulesSolid } from "react-icons/lia"; //7
import { MdOutlineBakeryDining } from "react-icons/md"; //8

const Items = ({ bit, data, onDelete }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [x, setx] = useState(false);

  function toggleX() {
    setx(!x);
  }

  // all icons
  function img(index) {
    switch (data[index].catagry) {
      case "Grocery":
        return <GiGroundSprout />;

      case "Food":
        return <IoFastFoodOutline />;

      case "Drink":
        return <RiDrinks2Line />;

      case "Fruits":
        return <GiShinyApple />;

      case "Sweets":
        return <GiWrappedSweet />;

      case "Stesnary":
        return <LiaPasteSolid />;

      case "Toyes":
        return <TbHorseToy />;

      case "Medicine":
        return <LiaCapsulesSolid />;

      case "Bekary":
        return <MdOutlineBakeryDining />;

      default:
        return (
          <img src="/images/default.png" alt="default" className="w-10 h-10" />
        );
    }
  }

  return (
    <div className={`h-full w-full transition-transform duration-500 p-2 `}>
      <h1>Todyes Expens </h1>
      <hr></hr>
      {data.length === 0 ? (
        <p className="ml-3 text-black">No expenses yet</p>
      ) : (
        data.map((item, index) => (
          <div
            key={index}
            className={`m-2 rounded-2xl bg-black text-white p-4 flex relative transition-all duration-400 gap-3 border-r-2 border-red-600 active:scale-90 ${activeIndex == index && "flex-col"} `}
            onClick={() => {
              setActiveIndex(activeIndex === index ? null : index);
            }}
          >
            {img(index)}
            <h1 className="absolute top-3 left-12 text-center">
              {item.catagry}{" "}
            </h1>

            <i
              className={`text-3xl absolute right-3 transition-all duration-300 text-center absolutet top-2 rotate-180 ${activeIndex === index && "rotate-360"}`}
            >
              {" "}
              ^{" "}
            </i>
            {activeIndex === index && (
              <div className="relative">
                <h1 className="text-amber-200">
                  {item.itmName}- Rs {item.prise}
                </h1>
                <p>{item.details}</p>
                <button
                  className="w-fit h-fit p-2 rounded-2xl absolute top-5 right-4 bg-red-500 active:bg-red-300 "
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(index);
                  }}
                >
                  {" "}
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Items;
