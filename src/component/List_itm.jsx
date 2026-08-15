import React, { useState } from "react";

const List_itm = ({ onAdd }) => {
  const [itmName, setitmName] = useState("");
  const [rupi, setrupi] = useState("");
  const [detail, setdetail] = useState("");
  const [items, setitems] = useState("item");

function valid() {
    if (
      itmName === "" ||
      rupi === "" ||
      detail === "" ||
      items === "---- Select Any ------"
    ) {
      alert("fill the form ");
    } else {
          onAdd({ catagry: items, itmName: itmName, prise: rupi, details: detail });

          setitems('')
          setitmName('')
          setrupi('')
          setdetail('')

    }
  }
  

  return (
    <div className="w-80 h-140 lg:90 bg-blue-200  rounded-3xl p-2 m-3 flex-col max-sm:w-[80vw]">
      <h1 className="text-15 ml-3 "> Select categary </h1>
      <select
        className="w-48 m-1 rounded-2xl bg-black text-white p-2 text-center"
        onChange={(elem) => {
          setitems(elem.target.value);
        }}
      >
        <option>---- Select Any ------</option>
        <option className="hover:bg-green-200"> Grocery </option>
        <option className="hover:bg-green-200"> Food </option>
        <option className="hover:bg-blue-600"> Drink </option>
        <option className="hover:bg-green-200"> Fruits </option>
        <option className="hover:bg-pink-300"> Sweets </option>
        <option className="hover:bg-blue-200"> Stesnary </option>
        <option className="hover:bg-amber-200"> Toyes </option>
        <option className="hover:bg-gray-200"> Medicine </option>
        <option className="hover:bg-pink-200"> Bekary </option>
      </select>

      <h1 className="ml-3">Enter the name of {items}</h1>
      <input
        type="text"
        className="h-10 m-2 bg-black text-white rounded-2xl p-2"
        placeholder="enter"
        value={itmName}
        onChange={(elem) => {
          setitmName(elem.target.value);
        }}
      />

      <h1 className="ml-3"> Enter the prise </h1>
      <input
        type="number"
        className="h-10 m-2 bg-black text-white rounded-2xl p-2"
        placeholder="000......"
        value={rupi}
        onChange={(elem) => {
          setrupi(elem.target.value);
        }}
      />

      <h1 className="ml-3"> Enter details </h1>
      <textarea
        className="w-60 h-50 rounded-3xl bg-black text-white p-2 m-2 "
        placeholder="Enter Details like here iti s fron, how was the place"
        value={detail}
        onChange={(elem) => {
          setdetail(elem.target.value);
        }}
      ></textarea>

      <button
        className="w-full h-10 rounded-2xl bg-red-200 active:scale-90"
        onClick={valid}
      >
        Add
      </button>
    </div>
  )
};
export default List_itm;
