import { useState } from "react";
import "./App.css";
function App(){
  const [searchText,setSearchText] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [movieData, setMovieData] = useState(null);
  const [curIndex, setIndex] = useState(-1);
  async function fetchDetails(id){
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=645af1a1&i=${id}`
    );
    const data = await response.json();
    setMovieData(data);
  }
  async function fetchMovie(movie){
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=645af1a1&s=${movie}`
    );
    const data = await response.json();
    if (data.Response === "True") {
      setMovies(data.Search);
    } else {
      setMovies([]);
      setError(data.Error);
    }
  }
  function showDetails(movie,index){
    fetchDetails(movie);
    setIndex(index);
  }
  function closeDetails(){
    setIndex(-1);
    setMovieData(null);
  }
  return(
    <div className="container">
      <div className="header">
        <h1>Movie Search App</h1>
      </div>
      <div className="searchSpace">
      <input value = {searchText} onChange={
          (e) => {
            setSearchText(e.target.value);
          }
        }/>
        <button onClick = {()=>{
          fetchMovie(searchText);
        }}>search</button>
      </div>
      <div className="errorMessage">
        {error && (
          <div>
            <p>{error}</p>
          </div>
        )}
      </div>
      <div className="movieGrid">
        {movies.map((movie, index) => (
        <div className="movieCard" key={index}>
          <div className="posterSection">
            <img 
              src=  {movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/250x375"} 
              alt={movie.Title}
            />
          </div>
          { curIndex!==index && (
              <div className="infoSection">
                <h2>{movie.Title}</h2>
                <p>{movie.Year}</p>
                <p>Type: {movie.Type}</p>
                <button onClick={() => showDetails(movie.imdbID, index)}>
                  details
                </button>
              </div>
            )
          }

          {curIndex === index && movieData && (
          <div className="moreDetails">
            <h2>{movieData.Title}</h2>
            <p>{movieData.Year}</p>
            <p>Type: {movieData.Type}</p>
            <p>Genre: {movieData.Genre}</p>
            <p>Director: {movieData.Director}</p>
            <p>Actors: {movieData.Actors}</p>
            <p>Plot: {movieData.Plot}</p>
            <p>Rating: {movieData.imdbRating}</p>
            <button onClick={closeDetails}>close</button>
          </div>
          )}
        </div>
        ))}
      </div>
    </div>
  );
}

export default App;