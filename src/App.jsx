import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Technologies from './components/Technologies';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { ParallaxWrapper, ZoomContainer, HorizontalScroll } from './components/parallax';

function App() {
  return (
    <ParallaxWrapper>
      <Layout>
        <ZoomContainer>
          <Hero />
        </ZoomContainer>
        
        <About />
        
        <HorizontalScroll>
          <Technologies />
          <Experience />
          <Projects />
          <Contact />
        </HorizontalScroll>
      </Layout>
    </ParallaxWrapper>
  );
}

export default App;