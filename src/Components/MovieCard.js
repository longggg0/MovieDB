import React, { useEffect, useState } from 'react'
import { Link, Links } from 'react-router-dom';

function MovieCard({ searchTerm }) {
  const [movie, setMovie] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null);

  const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  const API_KEY = "958d6a01f70bdd2609e4e773318aa457";
  const DEFAUL_API_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`;
  const SEARCH_API_URL = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}`;
  // useEffect(() => {
  //   fetch(API)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data);        // ✅ now data is defined
  //       setMovie(data.results);
  //       setLoading(false)   // save the movie data
  //     })
  //     .catch(err => console.log(err));
  // }, []);
  // if (loading) return <h3>Loading...</h3>;

  useEffect(() => {

    let finalApi = DEFAUL_API_URL;
    if (searchTerm) {
      // Encode the search term to safely include it in the URL
      const endcodedSearchTerm = encodeURIComponent(searchTerm)
      finalApi = `${SEARCH_API_URL}&query=${endcodedSearchTerm}`;
    }

    // Reset loading and error states for the new fetch
    setLoading(true)
    setError(null)

    //fetchData
    fetch(finalApi).then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP Error! status:${res.status}`);
      }
      return res.json();
    })
      .then((data) => {
        setMovie(data.results || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching Movie: ", err);
        setError("Failed to Loading Movie Data.");
        setLoading(false);
      });

  }, [searchTerm]);

  if (loading) return <h3 className='text-center mt-5'>Loading....</h3>
  if (error) return <h3 className='text-center text-danger mt-5'>Error: {error}</h3>
  if (movie.length === 0 && searchTerm) return <h3 className='text-center mt-5'>Results not found : {searchTerm}</h3>
  if (movie.length === 0) return <h3 className='text-center mt-5'>No movie available</h3>;

  return (
    <div >
      <div className="container">
        <div className='row w-100 '>
          {
            movie.map(d => (
              <div key={d.id} className='col-12 col-sm-6 col-md-3 col-lg-3 mb-4 g-5 '>
                <Link to={`/movie/${d.id}`} style={{ textDecoration: 'none', color: 'black' }}>
                  <div className="card h-100">
                    <img src={`${TMDB_IMAGE_BASE_URL}${d.backdrop_path}`} className="card-img-top" alt="..." />

                    <div className="card-body d-flex flex-column  ">
                      <h5 className="card-title">{d.title}</h5>
                      <p>{d.release_date}</p>
                      <p className="card-text">{d.vote_average} Rating ⭐️</p>
                      <Link to={`/movie/${d.id}`} className="btn btn-primary">Movie Detail</Link>
                    </div>
                  </div>
                </Link>
              </div>
            ))
          }
        </div>

      </div>
    </div>
  )
}

export default MovieCard

//
