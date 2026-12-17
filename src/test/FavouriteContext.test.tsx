
// render: Renders our helper component.
// screen: Finds elements in the rendered component.
// fireEvent: Simulates clicks.
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

// Import testing functions from Vitest.
import { describe, it, expect, beforeEach } from 'vitest';

// MovieProvider provides the context.
// useMovieContext lets us access its state and functions.
import {
    MovieProvider,
    useMovieContext
} from '../context/FavouriteContext';

import type Movies from '../types/movies';


// MOCK MOVIE
// This is the movie we will add and remove in our tests.
const mockMovie: Movies = {
    id: 1,
    title: 'Inception',
    poster_path: '/inception.jpg',
    release_date: '2010-07-16',
};


// HELPER COMPONENT
// We cannot directly call a React hook outside a component.
// So we create a small component that uses useMovieContext.
function ContextTester() {

    // Get the state and functions provided by MovieProvider.
    const {
        favourites,
        AddtoFavourites,
        removeFromFavourites,
        isFavourite,
    } = useMovieContext();

    return (
        <div>

            {/* Display the current number of favourites. */}
            <p>Count: {favourites.length}</p>

            {/* Display the result of isFavourite(). */}
            <p>
                Is favourite: {isFavourite(1) ? 'Yes' : 'No'}
            </p>

            {/* Button to call AddtoFavourites(). */}
            <button onClick={() => AddtoFavourites(mockMovie)}>
                Add
            </button>

            {/* Button to call removeFromFavourites(). */}
            <button onClick={() => removeFromFavourites(1)}>
                Remove
            </button>

        </div>
    );
}


describe('FavouriteContext', () => {

    // Start every test with an empty localStorage.
    beforeEach(() => {
        localStorage.clear();
    });


    // TEST 1: ADD MOVIE
    it('adds a movie to favourites', () => {

        render(
            <MovieProvider>
                <ContextTester />
            </MovieProvider>
        );

        // Simulate clicking the Add button.
        fireEvent.click(
            screen.getByRole('button', { name: 'Add' })
        );

        // After adding one movie, the count should become 1.
        expect(
            screen.getByText('Count: 1')
        ).toBeInTheDocument();
    });


    // TEST 2: REMOVE MOVIE
    it('removes a movie from favourites', () => {

        // Preload localStorage with one movie.
        // MovieProvider reads this when its state is initialized.
        localStorage.setItem(
            'favourites',
            JSON.stringify([mockMovie])
        );

        render(
            <MovieProvider>
                <ContextTester />
            </MovieProvider>
        );

        // Simulate clicking Remove.
        fireEvent.click(
            screen.getByRole('button', { name: 'Remove' })
        );

        // The movie should be removed, leaving an empty array.
        expect(
            screen.getByText('Count: 0')
        ).toBeInTheDocument();
    });


    // TEST 3: CHECK FAVOURITE
    it('correctly checks whether a movie is a favourite', () => {

        render(
            <MovieProvider>
                <ContextTester />
            </MovieProvider>
        );

        // Initially, the movie is not in favourites.
        expect(
            screen.getByText('Is favourite: No')
        ).toBeInTheDocument();

        // Add the movie.
        fireEvent.click(
            screen.getByRole('button', { name: 'Add' })
        );

        // Now isFavourite(1) should return true.
        expect(
            screen.getByText('Is favourite: Yes')
        ).toBeInTheDocument();
    });


    // TEST 4: LOCAL STORAGE
    it('saves favourites to localStorage', async () => {

        render(
            <MovieProvider>
                <ContextTester />
            </MovieProvider>
        );

        // Add the movie.
        fireEvent.click(
            screen.getByRole('button', { name: 'Add' })
        );

        // useEffect saves favourites to localStorage after state changes.
        // waitFor waits until the expected condition becomes true.
        await waitFor(() => {

            // Read the stored JSON string and convert it back into an array.
            const stored = JSON.parse(
                localStorage.getItem('favourites') || '[]'
            );

            // Verify that the movie was saved.
            expect(stored).toHaveLength(1);
            expect(stored[0].title).toBe('Inception');
        });
    });

});
