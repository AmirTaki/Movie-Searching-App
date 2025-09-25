const MovieCard = ({allMovieData, loading}) => {
    return (
      <div className="main flex justify-center items-center flex-wrap px-4 lg:px-10">
  
          
            {allMovieData.map((item, index) =>{
                const {Poster, Title, Year} = item
                return (
                
                <div key={index} className="p-2  w-100">
                    <div className="bg-[#40407a] p-3 rounded-2xl shadow-lg hover:-translate-y-1 border-2 border-gray-200">
                        <img className='rounded-lg w-full h-full mb-2' src={Poster} alt="" />
                        <h2 className='text-xl text-white font-bold'>{Title}</h2>
                        <h2 className='text-lg text-white mb-2'>Year : {Year}</h2>
                    </div>
                </div>
            )})}
    
      </div>
    )
}

export default MovieCard;
{/* <div className="p-2 lg:w-1/4 w-full  ">
    <div className="sub_child bg-[#002e4b] p-3 rounded-2xl">
        <img className="w-full rounded-lg mb-2" src="https://dummyimage.com/720x400" alt="img" />
        <h2 className="text-white text-xl font-bold">This is title</h2>
        <h2 className="text-white text-lg mb-2 ">Desc</h2>
    </div>
</div>

<div className="p-2 lg:w-1/4 w-full  ">
    <div className="sub_child bg-[#002e4b] p-3 rounded-2xl">
        <img className="w-full rounded-lg mb-2" src="https://dummyimage.com/720x400" alt="img" />
        <h2 className="text-white text-xl font-bold">This is title</h2>
        <h2 className="text-white text-lg mb-2 ">Desc</h2>
    </div>
</div>

<div className="p-2 lg:w-1/4 w-full  ">
    <div className="sub_child bg-[#002e4b] p-3 rounded-2xl">
        <img className="w-full rounded-lg mb-2" src="https://dummyimage.com/720x400" alt="img" />
        <h2 className="text-white text-xl font-bold">This is title</h2>
        <h2 className="text-white text-lg mb-2 ">Desc</h2>
    </div>
</div>

<div className="p-2 lg:w-1/4 w-full  ">
    <div className="sub_child bg-[#002e4b] p-3 rounded-2xl">
        <img className="w-full rounded-lg mb-2" src="https://dummyimage.com/720x400" alt="img" />
        <h2 className="text-white text-xl font-bold">This is title</h2>
        <h2 className="text-white text-lg mb-2 ">Desc</h2>
    </div>
</div> */}
