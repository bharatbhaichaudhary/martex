import React from "react";
import About from "./Index";
import Features from "./component/Features";
import Enhance from "./component/Enhance";
import Integrations from "./component/Integrations";
import Work from "./component/Work";
import BestSolutions from "./component/BestSolutions";
import Testimonials from "./component/Testimonials";
import Footer from "./component/Footer";

function Home() {
  return (
    <>
      <div className="overflow-hidden relative">
        <About />
        <Features />
        <Enhance />
        <Integrations />
        <Work />
        <BestSolutions />
        <Testimonials />
        <Footer />
      </div>
    </>
  );
}

export default Home;
