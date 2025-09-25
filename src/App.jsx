
import {  useState } from 'react'
import './App.css'
import MovieCard from './components/MovieCard'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'

function App() {
  const [allMovieData ,setallMovieData] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] =  useState(false)


  const fetchMovieData = async () => {
    try{

      await  fetch (`https://omdbapi.com/?s=${searchMovie}&apikey=a1de9591`)
    }
    catch(error) {

    }
  }
  return (
    <div className=''>
      <Navbar />
      <div className="bg">
        <SearchBar />
        <MovieCard />
      </div>
    </div>
  )
}

export default App
