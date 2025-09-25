
import {  useState } from 'react'
import './App.css'
import MovieCard from './components/MovieCard'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'

function App() {
  const [allMovieData ,setAllMovieData] = useState([])
  const [searchMovie, setSearcMovie] = useState('')
  const [loading, setLoading] =  useState(false)


  const fetchMovieData = async () => {
    try{
      setLoading(true)
      const res =   await  fetch (`https://omdbapi.com/?s=${searchMovie}&apikey=4743b145`);
      const data = await res.json();
      setAllMovieData(data)
      console.log(data)
      setLoading(false)
    }
    catch(error) {
      window.alert(error)
      setLoading(false)
    }
  }
  return (
    <div className=''>
      <Navbar />
      <div className="bg">
        <SearchBar searchMovie = {searchMovie} setSearcMovie = {setSearcMovie} fetchMovieData = {fetchMovieData}/>
        <MovieCard allMovieData = {allMovieData} loading = {loading}/>
      </div>
    </div>
  )
}

export default App
