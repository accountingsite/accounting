import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <HomePage />
      </main>
      <Footer />
    </>
  );
}

export default App;
