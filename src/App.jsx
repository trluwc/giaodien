import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavbarComponent from './components/NavbarComponent';
import PlantDetail from './components/PlantDetail';

function App() {
  return (
    <div className="app-wrapper">
      <NavbarComponent />
      <PlantDetail />
    </div>
  );
}

export default App;
