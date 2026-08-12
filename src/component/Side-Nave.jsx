import { VscGraph } from "react-icons/vsc";
import { RiAccountCircleLine } from "react-icons/ri";
import { RxDashboard, RxCross1 } from "react-icons/rx";

const Side_Nave = ({ show }) => {
  return (
    <div
      className="w-screen h-15 bg-blue-950 p-2 pt-10
      lg:w-70 lg:h-screen md:w-70 md:h-screen sm:w-70 sm:h-screen
      max-sm:absolute max-sm:bottom-0 max-sm:rounded-2xl max-sm:items-center max-sm:pt-0 max-sm:flex max-sm:justify-evenly"
    >
      <div className="flex flex-col gap-3 max-sm:flex-row max-sm:fixed max-sm:bottom-0 max-sm:left-0 max-sm:w-full max-sm:h-14 max-sm:px-2 max-sm:gap-2 max-sm:z-50">
        <button
          className="absolute top-1 left-28 mb-5 flex h-11 w-20 cursor-pointer items-center justify-center rounded-2xl text-2xl text-white transition-all duration-300 hover:bg-white hover:text-black max-sm:hidden"
          onClick={show}
          aria-label="Close sidebar"
        >
          <RxCross1 />
        </button>

        <div className="w-full h-15 rounded-2xl bg-black flex justify-center items-center gap-2 text-white hover:bg-gray-300 hover:text-black active:scale-90 cursor-pointer max-sm:bg-blue-950 max-sm:h-full max-sm:flex-1">
          <RxDashboard />
          <span>Dashboard</span>
        </div>

        <div className="w-full h-15 rounded-2xl bg-black flex justify-center items-center gap-2 text-white hover:bg-gray-300 hover:text-black active:scale-90 cursor-pointer max-sm:bg-blue-950 max-sm:h-full max-sm:flex-1">
          <VscGraph />
          <span>Graph</span>
        </div>

        <div className="w-full h-15 rounded-2xl bg-black flex justify-center items-center gap-2 text-white hover:bg-gray-300 hover:text-black active:scale-90 cursor-pointer max-sm:bg-blue-950 max-sm:h-full max-sm:flex-1">
          <RiAccountCircleLine />
          <span>Account</span>
        </div>
      </div>
    </div>
  );
}

export default Side_Nave
