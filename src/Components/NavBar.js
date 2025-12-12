import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

function NavBar({ onSearch }) {

    const [searchText, setSearchText] = useState("");
    const navigate = useNavigate(); 

    // Function to handle changes in the input field
    const handleInputChange = (e) => {
        const term = e.target.value;
        setSearchText(term);

        if (onSearch) {
            onSearch(term);
        }
        navigate('/'); 
    };

    // To prevent default form submission which reloads the page
    const handleFormSubmit = (e) => {
        e.preventDefault();
    }

    // Function to reset search term and navigate home when clicking the home link
    const handleHomeClick = () => {
        setSearchText(""); // Clear search bar
        if (onSearch) {
             onSearch(""); // Clear the parent search state (show default list)
        }
    }



    return (
        <div className='justify-content-center d-flex'>
            <nav className="navbar navbar-expand-lg navbar-light bg-light  justify-content-center w-75">
                <div className="container-fluid  justify-content-center">
                    <a className="navbar-brand" href="/" onClick={(e)=> e.preventDefault()}>MovieDB</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link to="/" className="nav-link active" aria-current="page" href="#" onClick={handleHomeClick}>Home</Link>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Character</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Upcomming</a>
                            </li>
                        </ul>
                        <form className="d-flex" onSubmit={handleFormSubmit}>
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={searchText} onChange={handleInputChange} />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default NavBar
