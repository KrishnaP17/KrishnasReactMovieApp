import './css/App.css'
//import MovieCard from "./components/MovieCard";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import NavBar from "./components/NavBar"; 
import {Routes, Route} from "react-router-dom";
import { MovieProvider } from './contexts/MovieContext';

function App() {
    // Conditional Rendering
    //const movieNumber = 1;


  return (
    // <>
    //   {/* so below we are passing the prop value for movie as a variable and inside of that we put another {} for defining the object with values passed as variables in MovieCard.jsx */}
    //   {movieNumber === 1 ? (<MovieCard movie={{title: "Tim's film", release_date: "2024"}}/>) : (<MovieCard movie={{title: "Joe's film", release_date: "2020"}}/>) }
    //   {/* or you can also do it like this: {movieNumber === 1 && `<MovieCard movie={{title: "Tim's film", release_date: "2024"}}/>`} */}

    // </>

    // <>
    //   <Home />
    // </>
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          {/* we want to go to the slash path and the element/component we want to display is home or favorites */}
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />

        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
