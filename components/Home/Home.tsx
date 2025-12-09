import Blog from "../Blog/Blog";
import About from "./About/About";
import Hero from "./Hero/Hero";
import Project from "./Project/Project";
import Services from "./Services/Services";
import WorkProcess from "./WorkProcess/WorkProcess";

const Home = () => {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Services />
      <WorkProcess />
      <Project />
      <Blog />
    </main>
  );
};

export default Home;
