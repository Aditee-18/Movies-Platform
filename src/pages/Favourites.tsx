import '../css/Favourites.css'
import { useMovieContext } from '../context/FavouriteContext'
import MoviesCard from '../components/MovieCard'
export default function Favourites(){
    const {favourites}=useMovieContext()
    
    return(
        <div className="favourites-empty">
            <h1>Favourites</h1>
            {favourites.length===0?("You dont have any favourite movie"):(
                <div className='moviegrid'>
                    {/*if i use curly brackets then we return in map function
                    but if we use () then we do an implicit return*/ }
                    {favourites.map(movie=>{return <MoviesCard movie={movie} key={movie.id}/>})}
                </div>
            )}
            
        </div>
    )
}