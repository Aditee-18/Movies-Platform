
// render: Renders a React component in the test environment.
// screen: Lets us find elements displayed on the page.
// fireEvent: Simulates user actions, such as typing and clicking.
// waitFor: Waits for an asynchronous condition to become true.
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

// describe: Groups related tests together.
// it: Defines an individual test.
// expect: Checks whether the actual result matches our expectation.
// beforeEach: Runs before every test.
// vi: Vitest's utility object for mocking functions and modules.
import { describe, it, expect, beforeEach, vi } from 'vitest';

import Home from '../pages/Home';
import { MovieProvider } from '../context/FavouriteContext';
import { getPopularMovies, searchMovies } from '../services/api';

import type Movies from '../types/movies';


// MOCK DATA
// Instead of requesting real movies from TMDB, we create fake movie data.
// This makes tests predictable and independent of the internet.
const mockMovies: Movies[] = [
    {
        id: 1,
        title: 'Inception',
        poster_path: '/inception.jpg',
        release_date: '2010-07-16',
    },
];


// MOCK THE API MODULE
// vi.mock replaces the real API module with fake functions.
// The real getPopularMovies and searchMovies will NOT make network requests.
vi.mock('../services/api', () => ({
    getPopularMovies: vi.fn(),
    searchMovies: vi.fn(),
}));


// HELPER FUNCTION
// Home uses MovieCard, and MovieCard uses useMovieContext.
// Therefore, we wrap Home in MovieProvider when rendering it in tests.
function renderHome() {
    return render(
        <MovieProvider>
            <Home />
        </MovieProvider>
    );
}


describe('Home page', () => {

    // Before every test:
    // 1. Clear old favourites from localStorage.
    // 2. Reset mock function call history.
    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();
    });


    // TEST 1: LOADING STATE
    it('shows the loading message while movies are loading', () => {

        // mockReturnValue specifies what the mocked function returns.
        // This Promise intentionally never resolves.
        // So Home remains in its loading state.
        vi.mocked(getPopularMovies).mockReturnValue(
            new Promise<Movies[]>(() => {})
        );

        renderHome();

        // Check whether the Loading message is visible.
        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });


    // TEST 2: MOVIE GRID
    it('displays movies after they load successfully', async () => {

        // Simulate a successful API response.
        // The API function immediately resolves with our mock movie array.
        vi.mocked(getPopularMovies).mockResolvedValue(mockMovies);

        const { container } = renderHome();

        // findByText waits for the movie to appear.
        // The movie is rendered after the API Promise resolves.
        expect(
            await screen.findByText('Inception')
        ).toBeInTheDocument();

        // container gives us access to the rendered DOM.
        // querySelector searches for an element with class "moviegrid".
        expect(
            container.querySelector('.moviegrid')
        ).toBeInTheDocument();
    });


    // TEST 3: ERROR STATE
    it('shows an error message if popular movies fail to load', async () => {

        // Simulate an API request that fails.
        // The Promise rejects instead of resolving.
        vi.mocked(getPopularMovies).mockRejectedValue(
            new Error('API failed')
        );

        renderHome();

        // Wait for Home's catch block to set and display the error.
        expect(
            await screen.findByText('Failed to load movies...')
        ).toBeInTheDocument();
    });


    // TEST 4: SEARCH FUNCTIONALITY
    it('searches for movies and displays the search results', async () => {

        // First API call: popular movies.
        vi.mocked(getPopularMovies).mockResolvedValue(mockMovies);

        // Search API call: return a different movie.
        vi.mocked(searchMovies).mockResolvedValue([
            {
                id: 2,
                title: 'The Dark Knight',
                poster_path: '/dark-knight.jpg',
                release_date: '2008-07-18',
            },
        ]);

        renderHome();

        // Wait for the initial popular movies to load.
        expect(
            await screen.findByText('Inception')
        ).toBeInTheDocument();

        // Find the search input and simulate typing.
        fireEvent.change(
            screen.getByPlaceholderText('Search Movies...'),
            {
                target: { value: 'The Dark Knight' },
            }
        );

        // Find the submit button and simulate a click.
        fireEvent.click(screen.getByRole('button',{name:"Search movies"}));

        // Wait for the search result to appear.
        expect(
            await screen.findByText('The Dark Knight')
        ).toBeInTheDocument();

        // Verify that searchMovies was called with the correct query.
        expect(searchMovies).toHaveBeenCalledWith('The Dark Knight');
    });

});
