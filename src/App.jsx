
import {  useState } from 'react'
import './App.css'
import MovieCard from './components/MovieCard'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'

function App() {
  const [allMovieData ,setallMovieData] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] =  useState(false)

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
