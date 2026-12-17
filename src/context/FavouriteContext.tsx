import {useState,useContext,useEffect, createContext} from 'react';

import type { ReactNode } from 'react';
import type Movies from '../types/movies';

// 2. Create Context with its type
const movieContext=createContext<MovieContextType | undefined>(undefined);
export const useMovieContext = () => {
    const context = useContext(movieContext);

    if (!context) {
        throw new Error("useMovieContext must be used within MovieProvider");
    }

    return context;
};



// 1. Define the type of data that Context will share
interface MovieContextType {
    favourites: Movies[];
    AddtoFavourites: (movie: Movies) => void;
    removeFromFavourites: (movieID: number) => void;
    isFavourite: (movieID: number) => boolean;
}

// 3. Define the type of children
interface MovieProviderProps {
    children: ReactNode;
}
//This function will provide state to any of the components that are inside it
//it just sits on top of them or around them and allows them to hook into or get access
//to specific function or states when they need to use it
// we are going to wrap out complete app in this movieprovider function
//that will allow the entire app to have access to some state that will be defined

//children is a reserved prop when you write a component and children is anything thats
//inside of the component that you rendered
export const MovieProvider=({children}:MovieProviderProps)=>{
    const [favourites,setFavourites]=useState<Movies[]>(()=>{
        const storedFavs=localStorage.getItem('favourites');
        return storedFavs?JSON.parse(storedFavs):[]
    }); //adding the type Movies removed the 
    //error line under id in below code

    //we dont need this as we are already loading local storage in the state
    // useEffect(()=>{
    //     const storedFavs=localStorage.getItem("favourites")

    //     if(storedFavs){
    //         setFavourites(JSON.parse(storedFavs))
    //     }
    // },[])
     
    //only runs when favourites changes
    useEffect(()=>{
        localStorage.setItem('favourites',JSON.stringify(favourites))
    },[favourites])


    //You're adding one movie to the existing array, not an entire array of movies.
    //so not Movies[] we write Movies - only one movie 
    const AddtoFavourites=(movie:Movies):void=>{
        setFavourites(prev=>[...prev,movie])
    }

    const removeFromFavourites=(movieID:number):void=>{
        setFavourites(prev=> prev.filter(movie=>movie.id!==movieID))
    }

    const isFavourite=(movieID:number):boolean=>{
        return favourites.some(movie=>movie.id===movieID)

    }
    //if we wnat all this above logic to be available to the children in the provider 
    // we need to provide a value to the provider 
    const value={
        favourites,
        AddtoFavourites,
        removeFromFavourites,
        isFavourite
    }
    return (
        <movieContext.Provider value={value}>
            {children}

        </movieContext.Provider>
    )
}