import './css/App.css'
import Navbar from './components/Navbar'
import Favourites from './pages/Favourites'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import { MovieProvider  } from './context/FavouriteContext'
// interface textprop{
//   display:string
// }

function App() {
  return (
    <MovieProvider>
      <Navbar />
      <main className="main-context">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fav" element={<Favourites />} />
        </Routes>

      </main>
    </MovieProvider>
  )
}

// function Text({display}:textprop){
//   return(
//     <p>{display}</p>
//   )
// }

export default App
