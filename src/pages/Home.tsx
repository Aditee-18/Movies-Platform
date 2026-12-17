import MoviesCard from "../components/MovieCard"
import { useState,useEffect } from "react"
import '../css/Home.css'
import { searchMovies,getPopularMovies } from "../services/api"
import type Movies from '../types/movies'

function Home() {
    const [searchQuery, setSearchQuery] = useState<string>("")
    const [movies,setMovies]=useState<Movies[]>([]); //typescript doesnt know what kind of array 
    //it will contain so it inferred it as never[] but later it
    // assign it popularmovies which it will not allow to be assigned to never[] 
    // so we specofy the type of array
    const [error,setError]=useState<string | null>(null);
    const [loading,setLoading]=useState(true);

    //If you put setLoading(false) only inside try, then on failure, loading would remain true forever.
    //finally executes regardless of whether the try succeeds or catch handles an error.
    useEffect(()=>{
        let loadPopularMovies=async()=>{
            try {
                const popularMovies=await getPopularMovies();
                setMovies(popularMovies)
            }catch(err){
                console.log(err);
                setError("Failed to load movies...")
            }
            finally {
                setLoading(false);
            }
        }
        loadPopularMovies()

    },[])

    // const movies:Movie[] = [
    //     { id: 1, title: "Avengers", release_date: "2012", url: "/Avengers.jpg" },
    //     { id: 2, title: "Up", release_date: "2004", url: "/Up.jpeg" },
    //     { id: 3, title: "Moana", release_date: "2009", url: "/Moana.jpeg" }
    // ]

    // so it specifies event (Submitevent) and which html element triggered the event
    //(Htmlformelement)
    const handlesubmit = async(e:React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        // alert(searchQuery);

        if(!searchQuery.trim()) return ;
        if (loading) return

        setLoading(true);
        try{
            const searchResults=await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        }catch(err){
            console.log(err);
            setError("Failed to load movies...")
        }
        finally{
            setLoading(false);
        }
        // setSearchQuery("");
    };

    return (
        <div className="home">
            <form className="search-form" onSubmit={handlesubmit}>
                <input type="text" 
                placeholder="Search Movies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setSearchQuery(e.target.value)}></input>
                {/** aria-label gives the icon-only button a meaningful accessible name. */}
                <button type="submit" className="search-btn" aria-label="Search movies">🔍</button>
            </form>

            {error && <div className="Error-msg">{error}</div>}

            {loading?<div className="Loading">Loading...</div>:
            // <div className="moviegrid"> //before adding new search code in handlesubmit
            //     {movies.map(movie => (movie.title.toLowerCase().startsWith(searchQuery.toLowerCase())) && 
            //     (<MoviesCard movie={movie} key={movie.id} />))}
            // </div>}
            <div className="moviegrid">
                {movies.map(movie => 
                (<MoviesCard movie={movie} key={movie.id} />))}
            </div>}
            
        </div>
    )
}

export default Home