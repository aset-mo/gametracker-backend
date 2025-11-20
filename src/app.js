import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Biblioteca from '../../gametracker-frontend/src/components/Biblioteca'; // <-- Import the real component

//  placeholder components for other routes
const AgregarJuego = () => <h1>Agregar Nuevo Juego</h1>; 
const Reseñas = () => <h1>Lista de Reseñas</h1>;


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Biblioteca />} /> {/* <-- Use the real component */}
          <Route path="/add" element={<AgregarJuego />} />
          <Route path="/reviews" element={<Reseñas />} />
          
          <Route path="/edit/:id" element={<AgregarJuego />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
