//display the list of all the movies
//search form
import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import "../css/Home.css";
import { searchMovies, getPopularMovies } from "../services/api";
function Home(){
    //[name of the state, function that will allow you to change the state] = useState(initial/default value of the state)
    const [searchQuery, setSearchQuery] = useState("");

    // const movies = [
    //     {id: 1, title: "John Wick", release_date: 2020},
    //     {id: 2, title: "Terminator", release_date: 1999},
    //     {id: 3, title: "Matrix", release_date: 1998},
    // ]

    //store the movies in state, it'll be a list
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    //put the function that you want to call when the array changes
    useEffect(() => {
        const loadPopularMovies = async () =>{
            //try to get the movies
            try{
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies);
            } catch (err) {
                console.log(err)
                setError("Failed to fetch popular movies")
            }
            finally{
                //no longer loading whether we have an error or not
                setLoading(false);
            }
        };

        loadPopularMovies();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault(); //prevent the form from refreshing after submitting
        //make sure what the user is searching for isn't an empty string
        if(!searchQuery.trim()) return;
        if(loading) return;

        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
            // if (searchResults && searchResults.length === 0) {
            //     setError(`No movies found for "${searchQuery}"`);
            // }
        }catch (err) {
            console.log(err);
            setError("Failed to search movies...");
            // setMovies([]); // Clear movies on error
        }
        finally{
            setLoading(false)
        }
    };

    return(
        <div className="home">
            {/* display the search form */}
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for movies..." className="search-input" 
                    //update the state below based on what the user types in the search box
                    value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit" className="search-button">Search</button> 
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (<div className="loading">Loading...</div>): (
            /* display the movies in a row */
                <div className="movies-grid">
                    {movies.map((movie) => (
                        //display the movies that match the search query otherwise display all the movies
                        //  movie.title.toLowerCase().startsWith(searchQuery) && (<MovieCard movie={movie} key={movie.id} />)
                            <MovieCard movie={movie} key={movie.id} />

                        ))}
                </div> 
            )}

        </div>
    )
}

export default Home