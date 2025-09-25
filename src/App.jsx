
import './App.css'
import MovieCard from './components/MovieCard'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'

function App() {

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
