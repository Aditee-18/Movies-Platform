
// Import the testing functions.
// vi gives us mocking utilities.
// afterEach runs after every test.
import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from 'vitest';

import {
    getPopularMovies,
    searchMovies
} from '../services/api';

import type Movies from '../types/movies';


// MOCK API DATA
const mockMovies: Movies[] = [
    {
        id: 1,
        title: 'Inception',
        poster_path: '/inception.jpg',
        release_date: '2010-07-16',
    },
];


describe('Movie API functions', () => {

    // Create a mock function to replace the global fetch().
    const fetchMock = vi.fn();

    beforeEach(() => {

        // Replace the actual global fetch with our mock function.
        vi.stubGlobal('fetch', fetchMock);

        // Clear previous calls and mock behaviour.
        fetchMock.mockReset();
    });


    // TEST 1: POPULAR MOVIES
    it('fetches popular movies and returns the results', async () => {

        // Simulate the response returned by fetch().
        // response.json() will return an object containing results.
        fetchMock.mockResolvedValue({
            json: async () => ({
                results: mockMovies
            }),
        });

        // Call the actual API service function.
        const result = await getPopularMovies();

        // Verify that fetch was called with the popular movies endpoint.
        expect(fetchMock).toHaveBeenCalledWith(
            expect.stringContaining('/movie/popular?api_key=')
        );

        // Verify that the function returns data.results.
        expect(result).toEqual(mockMovies);
    });


    // TEST 2: SEARCH MOVIES
    it('searches movies using the given query', async () => {

        // Simulate a successful search response.
        fetchMock.mockResolvedValue({
            json: async () => ({
                results: mockMovies
            }),
        });

        // Call searchMovies with a search query.
        const result = await searchMovies('The Dark Knight');

        // Check whether the URL contains the encoded search query.
        // Spaces become %20 because encodeURIComponent() encodes them.
        expect(fetchMock).toHaveBeenCalledWith(
            expect.stringContaining('query=The%20Dark%20Knight')
        );

        // Verify that the API function returns the movie array.
        expect(result).toEqual(mockMovies);
    });


    // TEST 3: NETWORK ERROR
    it('propagates a network error', async () => {

        // Simulate fetch() failing with a network error.
        fetchMock.mockRejectedValue(
            new Error('Network error')
        );

        // The function should reject with the same error.
        await expect(
            getPopularMovies()
        ).rejects.toThrow('Network error');
    });


    // Restore the original global fetch after each test.
    afterEach(() => {
        vi.unstubAllGlobals();
    });

});
