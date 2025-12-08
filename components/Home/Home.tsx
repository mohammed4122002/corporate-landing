import About from "./About/About";
import Hero from "./Hero/Hero";
import Services from "./Services/Services";
import WorkProcess from "./WorkProcess/WorkProcess";

const Home = () => {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Services />
      <WorkProcess />
    </main>
  );
};

export default Home;
