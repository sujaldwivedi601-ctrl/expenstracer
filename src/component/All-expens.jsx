

const All_expens = ({bit, show}) => {
  return (
    <div className='w-screen h-screen bg-cyan-800 flex flex-col'>
        <div className="w-full h-15 p-2 bg-red-950 ">
{bit==0 && (
 <i
  className="flex h-10 w-20 cursor-pointer items-center justify-center rounded-2xl text-2xl font-bold not-italic text-white transition-all duration-300 hover:bg-white hover:text-black max-sm:hidden"
  role="button"
  onClick={show}
>
  =
</i>
)}
        </div>
      
    </div>
  )
}

export default All_expens
