import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/feature";
import Page2 from "./components/page";
import Footer from "./components/footer";
import Page3 from "./components/page3";
import PageFeatures from "./components/pagefeature";
import BlogPage from "./components/blogpage";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
       
      <Page2 />
      {/* <Page3 /> */}
      <PageFeatures />
      <BlogPage />
      <Footer />
    </>
  );
}

export default App;
