import { useEffect } from "react";
import Nav from "@/sections/Nav";
import Hero from "@/sections/Hero";
import Manifesto from "@/sections/Manifesto";
import Route from "@/sections/Route";
import HostBooks from "@/sections/HostBooks";
import Cars24 from "@/sections/Cars24";
import Web3 from "@/sections/Web3";
import Projects from "@/sections/Projects";
import Travels from "@/sections/Travels";
import { Contact, Toolkit } from "@/sections/Closing";

const App = () => {
  // The browser looks for #section before React has drawn it, so jump there once fonts settle.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.fonts.ready.then(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
  }, []);

  return (
    <>
      <a className="skip" href="#route">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Route />
        <HostBooks />
        <Cars24 />
        <Web3 />
        <Projects />
        <Travels />
        <Toolkit />
        <Contact />
      </main>
    </>
  );
};

export default App;
