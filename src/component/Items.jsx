const Items = ({ bit }) => {
  return (
    <div className={`absolute top-0 right-0 h-screen w-screen bg-pink-200 transition-transform duration-500 ${bit ? "translate-x-0" : "translate-x-full"}`} />
  )
}

export default Items
