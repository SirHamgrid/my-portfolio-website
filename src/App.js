import logo from './logo.svg';
import './App.css';
import NavBar from './components/NavBar.js';
import Banner from './components/Banner.js';
import Skills from './components/Skills.js';
import Projects from './components/Projects.js';
import Contact from './components/Contact.js';
import { Footer } from './components/Footer.js'; // Note: Removed Newsletter import

function App() {
  return (
    <div className="App">
      <NavBar></NavBar>
      <Banner></Banner>
      <Skills></Skills>
      <Projects></Projects>
      <Contact></Contact>
      <Footer></Footer> 
    </div>
  );
}

export default App;