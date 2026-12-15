/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {About} from './components/About';
import {Contact} from './components/Contact';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {LearningJourney} from './components/LearningJourney';
import {Navbar} from './components/Navbar';
import {Projects} from './components/Projects';
import {Services} from './components/Services';
import {Skills} from './components/Skills';
import {Tools} from './components/Tools';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Tools />
        <LearningJourney />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
