import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { MovieProvider, useMovieContext } from '../context/FavouriteContext';
import MoviesCard from '../components/MovieCard';

// Fake movie data for testing
const mockMovie = {
    id: 1,
    title: 'Inception',
    poster_path: '/inception.jpg',
    release_date: '2010-07-16',
};

// Helper component to observe the favourites state
function FavouriteChecker() {
    const { favourites } = useMovieContext();

    return <p>Favourites count: {favourites.length}</p>;
}

describe('MoviesCard', () => {

    // Clear localStorage before every test
    beforeEach(() => {
        localStorage.clear();
    });

    // Test 1: Movie title
    it('renders the movie title', () => {
        render(
            <MovieProvider>
                <MoviesCard movie={mockMovie} />
            </MovieProvider>
        );

        expect(screen.getByText('Inception')).toBeInTheDocument();
    });

    // Test 2: Release date
    it('renders the release date', () => {
        render(
            <MovieProvider>
                <MoviesCard movie={mockMovie} />
            </MovieProvider>
        );

        expect(screen.getByText('2010-07-16')).toBeInTheDocument();
    });

    // Test 3: Movie poster
    it('renders the movie poster', () => {
        render(
            <MovieProvider>
                <MoviesCard movie={mockMovie} />
            </MovieProvider>
        );

        const poster = screen.getByAltText('Inception');

        expect(poster).toBeInTheDocument();

        expect(poster).toHaveAttribute(
            'src',
            'https://image.tmdb.org/t/p/w500/inception.jpg'
        );
    });

    // Test 4: Add movie to favourites
    it('adds a movie to favourites when clicked', () => {
        render(
            <MovieProvider>
                <MoviesCard movie={mockMovie} />
                <FavouriteChecker />
            </MovieProvider>
        );

        const button = screen.getByRole('button');

        fireEvent.click(button);

        expect(screen.getByText('Favourites count: 1')).toBeInTheDocument();
    });

    // Test 5: Remove movie from favourites
    it('removes a movie from favourites when clicked again', () => {
        render(
            <MovieProvider>
                <MoviesCard movie={mockMovie} />
                <FavouriteChecker />
            </MovieProvider>
        );

        const button = screen.getByRole('button');

        fireEvent.click(button);
        fireEvent.click(button);

        expect(screen.getByText('Favourites count: 0')).toBeInTheDocument();
    });
    
    //Test 6: fav button rendering
    it('renders the favourite button', () => {
        render(
            <MovieProvider>
                <MoviesCard movie={mockMovie} />
            </MovieProvider>
        );

        expect(screen.getByRole('button')).toBeInTheDocument();
    });

});
