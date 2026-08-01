import { Layout } from "@layout/Layout";
import { Hero } from "@sections/Hero";
import { Work } from "@sections/Work";
import { ExperienceSection } from "@sections/Experience";
import { Skills } from "@sections/Skills";
import { About } from "@sections/About";
import { Contact } from "@sections/Contact";

function App() {
  return (
    <Layout>
      <Hero />
      <Work />
      <ExperienceSection />
      <Skills />
      <About />
      <Contact />
    </Layout>
  );
}

export default App;
