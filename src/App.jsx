import Navbar from "./Component/Navbar";
import Hero from "./Component/Home";
import About from "./Component/About";
import Service from "./Component/Service";
import Product from "./Component/Product";
import Process from "./Component/Process";
import Contact from "./Component/Contact";
import Footer from "./Component/Footer";
import Techstack from "./Component/Techstack";


function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Service />
        </section>

        <section id="techstack">
            <Techstack />
          </section>

        <section id="products">
          <Product />
        </section>

  
        <section id="process">
          <Process />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
