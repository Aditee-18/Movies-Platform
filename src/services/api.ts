const API_KEY=import.meta.env.VITE_API_KEY
const BASE_URL="https://api.themoviedb.org/3"
import type Movies from '../types/movies'

interface MovieResponse{
    results:Movies[]
}


//getting most popular movies - results contains movies(title,release_date etc)
//const doesn't mean the contents can never change.
//It means you cannot assign a completely new value to that variable.
export const getPopularMovies=async():Promise<Movies[]>=>{
    const response=await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    const data:MovieResponse=await response.json()
    return data.results
}
//search movies
//.json() parses the response body from JSON format into a 
// JavaScript object so you can access its data.
export const searchMovies=async(query:string):Promise<Movies[]>=>{
    const response=await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    const data:MovieResponse=await response.json()
    return data.results
}


//Even though you're returning data.results, an async function always returns a Promise.

//Why? Because fetching data takes time. JavaScript doesn't wait synchronously 
// for the server to respond.

//What does Promise<Movie[]> mean?
// Break it into two parts:
// - Movie[] = an array of Movie objects.
// - Promise<Movie[]> = a Promise that will eventually resolve to an array of Movie objects.
// async function returns a Promise that will provide the array once the API request 
// finishes.