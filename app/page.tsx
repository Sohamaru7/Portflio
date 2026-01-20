// This is your home page - equivalent to App.tsx
// The file path app/page.tsx = the route "/"

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Resume />
            <Contact />
            <Footer />
        </div>
    );
}
