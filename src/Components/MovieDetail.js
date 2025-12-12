import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // 👈 Import useParams

function MovieDetail() {

    const { id } = useParams();

    const [movieDetails, setMovieDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
    const API_KEY = "958d6a01f70bdd2609e4e773318aa457";
    const DETAIL_API_URL = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`;

    // Use useEffect to fetch data when the ID changes
    useEffect(() => {
        if (!id) return; //check for safety
        setLoading(true);
        setError(null);

        //Fetch call using the ID in the URL
        fetch(DETAIL_API_URL).then(res => res.json()).then((data) => {
            setMovieDetails(data);
            setLoading(false);
        })
            .catch((err) => {
                console.log("Error fetching movie details :", err)
                setError("Failed to load movie details");
                setLoading(false);
            })
    }, [id])

    if (loading) return <h3 className='text-center mt-5'>Loading Movie Details....</h3>;
    if (error) return <h3 className='text-center text-danger mt-5'>Error: {error}</h3>;

    return (
        <>
            <section className="bg-white">
    <div className="container py-5">
        <div className="row align-items-center">
            <div className="col-12 col-md-6 col-lg-5 d-flex justify-content-center mb-4 mb-md-0">
                <img
                    src={`${IMAGE_BASE_URL}${movieDetails.poster_path}`}
                    className="img-fluid rounded shadow-lg"
                    style={{ maxWidth: '350px' }}
                    alt={`Poster for ${movieDetails.title}`}
                />
            </div>
            <div className="col-12 col-md-6 col-lg-7">
                <h1 className="display-4 fw-bolder">
                    {movieDetails.title}
                </h1>
                    <p className='lead fst-italic text-secondary mb-3'>"{movieDetails.tagline}"</p>
                
                <div className="mb-4">
                    { movieDetails.genres.map((genre) => (
                        <span 
                            key={genre.id} 
                            className="badge bg-secondary me-2 p-2" 
                        >
                            {genre.name}
                        </span>
                    ))}
                </div>
                <p className='text-muted mb-1'> 
                    <i className="bi bi-calendar-check me-2"></i> 
                    Release Date: {movieDetails.release_date}
                </p>
                <p className='text-muted mb-4'> 
                    <i className="bi bi-clock-history me-2"></i> 
                    Runtime: {movieDetails.runtime} minutes
                </p>
                
                <h4 className='mt-4'>Overview</h4>
                <p className="lead text-muted mb-4">
                    {movieDetails.overview}
                </p>
                
                <p className='fw-bold fs-5'>
                    Rating: {movieDetails.vote_average} / 10 
                    <span className='text-warning ms-2'>⭐️</span>
                </p> 
            </div>

        </div>
    </div>
</section>
        </>
    );
}

export default MovieDetail;