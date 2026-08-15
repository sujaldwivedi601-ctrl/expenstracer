import { useState } from "react";
import Items from "./Items"
import List_itm from "./List_itm"

const All_expens = ({ bit, show }) => {

  const [toggle, settoggle] = useState(false)
  const [data, setdata] = useState(() => {
    const saved = localStorage.getItem("expens");
    return saved ? JSON.parse(saved) : [];
  })

  // get date
  function getCurrentDate() {
  const today = new Date();

  const day = today.getDate();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();

  console.log(`${day}-${month}-${year}`);
}

  function toggal() {
    settoggle(!toggle)
  }

  function addExpense(expense) {
    const newExpens = [...data, expense]
    setdata(newExpens)
    localStorage.setItem("expens", JSON.stringify(newExpens))
  }

  function deleteExpense(index) {
    const newExpens = data.filter((_, i) => i !== index)
    setdata(newExpens)
    localStorage.setItem("expens", JSON.stringify(newExpens))
  }

  function clearAll() {
    setdata([])
    localStorage.clear()
  }

  return (
    <div className='w-screen h-screen bg-cyan-800 relative'>

    {/* top navigation */}
      <div className="w-full h-15 p-2 bg-red-950 flex relative">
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
          className="w-fit h-fit mb-4 p-2 flex justify-center items-center bg-green-400 rounded-3xl active:scale-90 active:bg-green-500"
          onClick={toggal} >
          Add Expens
          <span className={`text-2xl ml-2 transition-all duration-300 rotate-180 ${toggle && "rotate-360" }`}>
            ^
          </span>
        </button>
        <button className="w-fit h-fit p-2 rounded-3xl bg-red-300 active:scale-90 absolute right-5"
         onClick={clearAll}
         >Clear All</button>
      </div>

      <div className="w-full h-screen  overflow-y-auto flex max-sm:flex-col">
        
        {toggle && <List_itm onAdd={addExpense} />}
        <Items bit={bit} data={data} onDelete={deleteExpense} />

      </div>

      </div>
      )
    }
  
    export default All_expens ;