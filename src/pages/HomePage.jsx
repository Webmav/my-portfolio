import AboutMe from "../components/homepage-components/AboutMe";
import Contact from "../components/homepage-components/Contact";
import Hero from "../components/homepage-components/Hero";
import Projects from "../components/homepage-components/Projects";
// import Services from "../components/Services";

export default function HomePage() {
    return(
        <div className="text-indigo-700 bg-white">
            <Hero />
            <AboutMe />
            <Projects />
            {/* <Services /> */}
            <Contact />
        </div>
    )
}