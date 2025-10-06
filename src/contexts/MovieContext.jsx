//not really a component. It is meant to provide some global state and helper functions which we can use in multiple places in the application
import { createContext, useState, useContext, useEffect} from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

//the below will provide state to any of the components that are wrapped around it
export const MovieProvider = ({children}) => {
    const [favorites, setFavorties] = useState([]);

    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites");
        if(storedFavs) setFavorties(JSON.parse(storedFavs));
    }, [])

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites])

    const addToFavorites = (movie) => {
        setFavorties(prev => [...prev, movie])

    }
    const removeFromFavorites = (movieId) => {
        setFavorties(prev => prev.filter((movie) => movie.id !== movieId));
    }

    const isFavorite = (movieID) => {
        return favorites.some(movie => movie.id === movieID)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
}
//wrap the entire app in the movieprovider context