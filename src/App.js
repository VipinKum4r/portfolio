import Navbar from "./components/Navbar";
import { ThemeProvider } from "styled-components";
import { useState, lazy, Suspense } from "react";
import { darkTheme, lightTheme } from './utils/Themes.js'

import HeroSection from "./components/HeroSection";
import Skills from "./components/Skills";

import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Education from "./components/Education";
import styled from "styled-components";

// Loaded on demand: only needed once a project card is opened
const ProjectDetails = lazy(() => import("./components/ProjectDetails"));

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  width: 100%;
  overflow-x: hidden;
`

const Wrapper = styled.div`
  background: linear-gradient(38.73deg, rgba(204, 0, 187, 0.15) 0%, rgba(201, 32, 184, 0) 50%), linear-gradient(141.27deg, rgba(0, 70, 209, 0) 50%, rgba(0, 70, 209, 0.15) 100%);
  width: 100%;
  clip-path: polygon(0 0, 100% 0, 100% 100%,30% 98%, 0 100%);
`
function App() {
  const [darkMode] = useState(true);
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
        <a className="skip-link" href="#about">Skip to content</a>
        <Navbar />
        <Body>
          <main>
            <HeroSection />
            <Wrapper>
              <Skills />
              <Experience />
            </Wrapper>
            <Projects openModal={openModal} setOpenModal={setOpenModal} />
            <Wrapper>
              <Education />
              <Contact />
            </Wrapper>
          </main>
          <Footer />
          {openModal.state &&
            <Suspense fallback={null}>
              <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
            </Suspense>
          }
        </Body>
    </ThemeProvider>
  );
}

export default App;
