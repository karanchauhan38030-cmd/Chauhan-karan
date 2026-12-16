/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {About} from './components/About';
import {Contact} from './components/Contact';
import {DigitalMarketingTopics} from './components/DigitalMarketingTopics';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {LearningJourney} from './components/LearningJourney';
import {Navbar} from './components/Navbar';
import {Projects} from './components/Projects';
import {SkillsAndTools} from './components/SkillsAndTools';
import {WorkGallery} from './components/WorkGallery';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <SkillsAndTools />
        <LearningJourney />
        <DigitalMarketingTopics />
        <Projects />
        <WorkGallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
