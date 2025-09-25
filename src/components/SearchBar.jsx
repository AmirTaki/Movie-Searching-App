const SearchBar = () => {
    return (
        <div className="main flex justify-center  py-5">
            <input type="text" 
                placeholder="Search"
                className="rounded-l-lg w-80 bg-gray-200 placeholder-gray-400 p-2 outline-none border-2 border-gray-500 
                text-black  "
            />
            <button className="bg-[#40407a] px-4 text-white rounded-r-lg">
                Search
            </button>
        </div>
    )
}

export default SearchBar;