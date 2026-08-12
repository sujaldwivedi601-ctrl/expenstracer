import { useState } from "react";
import Items from "./Items"
import List_itm from "./List_itm"

const All_expens = ({ bit, show }) => {
  const [toggle, settoggle] = useState(false)

  function toggal() {
    settoggle(!toggle)
  }

  return (
    <div className='w-screen h-screen bg-cyan-800 relative'>
    {/* top navigation */}
      <div className="w-full h-15 p-2 bg-red-950 flex">
        {!bit && (
          <i
            className="flex h-10 w-20 cursor-pointer items-center justify-center rounded-2xl text-2xl font-bold not-italic text-white transition-all duration-300 hover:bg-white hover:text-black max-sm:hidden"
            role="button"
            onClick={show}
          >
            =
          </i>
        )}

        <button
          className="w-30 h-12 mb-4 flex justify-center items-center bg-green-400 rounded-3xl active:scale-90 active:bg-green-500"
          onClick={toggal} >
          CREATE
          <span className={`text-2xl ml-2 transition-all duration-300 ${toggle ? "rotate-180" : "rotate-0"}`}>
            ^
          </span>
        </button>
      </div>

      <div className="w-full h-screen bg-amber-300 p-3 overflow-y-auto flex max-sm:flex-col">
        
        {toggle && <List_itm />}
        <Items bit={bit}/>

      </div>

      </div>
      )
    }

    export default All_expens ;