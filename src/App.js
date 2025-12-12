import logo from './logo.svg';
import './App.css';
import NavBar from './Components/NavBar';
import MovieCard from './Components/MovieCard';
import { useState } from 'react';
import { Route, Router, Routes } from 'react-router-dom';
import MovieDetail from './Components/MovieDetail';

function App() {
  //Declare the central state here
  const [searchTerm, setSearchTerm] = useState("");

  //Function to update the state from the NavBar
  const handleSearch = (term) =>{
    setSearchTerm(term);
  }

  return (
    // <>
    // <div>
    //   <nav>
    //     <NavBar onSearch={handleSearch}/>
    //   </nav>
    //   <main className=' mb-4 w-100'>
    //     <MovieCard searchTerm={searchTerm}/>
    //   </main>
    // </div>
    // </>
      <>
      <NavBar onSearch={handleSearch}/>
      <Routes>
        <Route path='/' element={<MovieCard searchTerm={searchTerm}/>}/>
        <Route path='/movie/:id' element={<MovieDetail/>}/>
      </Routes>
      </>
  );
}

export default App;
