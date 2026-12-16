import '../css/MovieCard.css'
import type Movies from '../types/movies'
import { useMovieContext } from '../context/FavouriteContext'


interface MovieProp{
    movie:Movies
}
function MoviesCard({ movie }:MovieProp) {
    const {AddtoFavourites,removeFromFavourites,isFavourite} = useMovieContext()
    const favourite=isFavourite(movie.id)

    function onFavouriteClick(e:React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault(); //not necessary
        if (favourite) removeFromFavourites(movie.id)
            else AddtoFavourites(movie)
    }


    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}></img>
                <div className="movie-overlay">
                    <button className={`fav-btn ${favourite?"active":""}`} 
                    onClick={onFavouriteClick}>♥</button> {/*a text heart*/}
                </div>
            </div>
            <div className="movie-info">
                <h2>{movie.title}</h2>
                <p>{movie.release_date}</p>
            </div>

        </div>
    )

}

export default MoviesCard