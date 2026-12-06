import Loader from './components/Loader/Loader.jsx';
import Cursor from './components/Cursor/Cursor.jsx';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import About from './components/About/About.jsx';
import Skills from './components/Skills/Skills.jsx';
import Projects from './components/Projects/Projects.jsx';
import Education from './components/Education/Education.jsx';
import Subjects from './components/Subjects/Subjects.jsx';
import Plans from './components/Plans/Plans.jsx';
import Credo from './components/Credo/Credo.jsx';
import Footer from './components/Footer/Footer.jsx';
export default function App() {
  return (<>
    <Loader /><Cursor />
    <Header />
    <main><Hero /><About /><Skills /><Projects /><Education /><Subjects /><Plans /><Credo /></main>
    <Footer />
  </>);
}
