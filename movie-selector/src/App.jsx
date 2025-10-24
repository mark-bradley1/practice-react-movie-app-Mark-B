import { useState } from 'react'
import './App.css'
import Spinner from './components/Spinner';
import Loading from './components/Loading';
import Button from './components/Button';
import ErrorPage from './components/ErrorPage';
import MovieSelector from './components/MovieSelector';

function App() {
  return (
    <div>
      <MovieSelector />
    </div>
  );
}

export default App;
