import { useState } from "react";
import "./App.css";
function App(){
  const [searchText,setSearchText] = useState("");
  const [movieData, setMovieData] = useState(null);
  async function fetchMovie(movie){
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=645af1a1&t=${movie}`
    );
    const data = await response.json();
    setMovieData(data);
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
      <div>
        {movieData && movieData.Response === "False" && (
          <div>
            <p>{movieData.Error}</p>
          </div>
        )}
        {movieData && movieData.Response == "True" && (
          <div className="movieCard">
            <div className="posterSection">
              <img src={movieData.Poster} alt={movieData.Title} />
            </div>
            <div className="infoSection">
              <h2>{movieData.Title}</h2>
              <p>{movieData.Year}</p>
              <p>genre: {movieData.Genre}</p>
              <p>Director: {movieData.Director}</p>
              <p>Actors: {movieData.Actors}</p>
              <p>plot: {movieData.Plot}</p>
              <p>imdbRating: {movieData.imdbRating}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;