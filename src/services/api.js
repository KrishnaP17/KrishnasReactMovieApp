//normal js functions responsible for calling the API
const API_KEY = "f12ce961732c212c9e2e08d064b649d4";
const BASE_URL = "https://api.themoviedb.org/3";

//two operations needed: search the movies, display today's popular movie

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`); //fetch the results
    const  data = await response.json(); //wait till we get the results and convert it to json
    return data.results; //take the results and return it 
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`); //fetch the results
    const  data = await response.json(); //wait till we get the results and convert it to json
    return data.results; //take the results and return it 
};

