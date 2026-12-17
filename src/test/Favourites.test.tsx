import {render,screen} from '@testing-library/react'
import {describe, it,expect,beforeEach} from 'vitest'
import { MovieProvider,useMovieContext } from '../context/FavouriteContext'
import Favourites from '../pages/Favourites';

// Fake movie data for testing
const mockMovie = {
    id: 1,
    title: 'Inception',
    poster_path: '/inception.jpg',
    release_date: '2010-07-16',
};


describe('Favourites page',()=>{
    //clear local storage before every test
    beforeEach(()=>{
        localStorage.clear();
    })

    // Test1: Heading
    it('renders the Favourites heading',()=>{
        render(
            <MovieProvider>
                <Favourites/>
            </MovieProvider>
        )

        expect(
            screen.getByRole('heading',{name:'Favourites'})
        ).toBeInTheDocument();
    });

    //Test2: Empty state
    it('show a message when there are no favourites movies',()=>{
        render(
            <MovieProvider>
                <Favourites/>
            </MovieProvider>
        );

        expect(screen.getByText('You dont have any favourite movie')).toBeInTheDocument();
    });

    //Test 3: displays favourite movies
    it('displays favourite movies when they exist',()=>{
        //setting mock movie in the locastorage
        localStorage.setItem('favourites',JSON.stringify([mockMovie]));
        render(
            <MovieProvider>
                <Favourites/>
            </MovieProvider>
        );


        expect(screen.getByText('Inception')).toBeInTheDocument();
    });
});


