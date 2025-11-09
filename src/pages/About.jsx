import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <>
      <Helmet>
        <title>The Blueprint - Dusty Crates</title>
        <meta name="description" content="The manifesto and mission of Dusty Crates. This is the official record of hip-hop culture." />
      </Helmet>

      <main className="container mx-auto px-2 py-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-4">
            <h1 className="text-6xl md:text-8xl">THE BLUEPRINT</h1>
            <p className="text-xl georgia-font text-gray-600">The Mission of Dusty Crates</p>
          </div>

          <div className="mb-4">
            <img alt="A grainy, high-contrast black-and-white photo of a classic 90's New York street scene with a graffiti-covered subway car" className="w-full h-64 object-cover image-filter" src="https://images.unsplash.com/photo-1658591653284-a0cfd7a93f05" />
          </div>

          <div className="magazine-box">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Column 1: Our Manifesto */}
              <div className="border-r border-black pr-6">
                <h2 className="text-4xl mb-3">OUR WORD IS BOND</h2>
                <div className="space-y-4 georgia-font text-lg">
                  <p>Let's get one thing straight: This ain't no blog.</p>
                  <p>This is the official record. This is the chronicle. In an era of plastic, auto-tuned nonsense and 15-second trends, someone has to hold the line. Someone has to keep the history straight for the heads who know, and for the shorties who need to learn.</p>
                  <p>That's Dusty Crates.</p>
                  <p>We were born from the crackle of vinyl, the hiss of a cassette tape, and the smell of a hot-off-the-press magazine. We are here to document and preserve the Four Elements—the DJ, the MC, the B-Boy, and the Graf Writer—and the Fifth Element that binds them all: <strong className="font-bold">Knowledge</strong>.</p>
                </div>
              </div>

              {/* Column 2: The Standard */}
              <div>
                <h2 className="text-4xl mb-3">THE 5 MIC STANDARD</h2>
                <div className="space-y-4 georgia-font text-lg">
                  <p>We don't chase clicks. We don't ride waves. We <em className="italic">build</em> the archives.</p>
                  <p>We are the protectors of the boom-bap, the guardians of the Golden Era, and the critics who still believe a '5 Mic' rating <em className="italic">means</em> something. Our standard is unwavering, and our voice is authentic.</p>
                  <ul className="space-y-2 list-disc list-inside">
                    <li><strong>We value:</strong> Lyricism over hype. Production over polish. Culture over commodity.</li>
                    <li><strong>We cover:</strong> The pioneers who built this, the masters who perfected it, and the true-school artists keeping it alive.</li>
                  </ul>
                  <p>This site is for the crate diggers, the lyric-checkers, and the true school. If you're looking for watered-down, corporate-approved 'content,' you're in the wrong place.</p>
                  <p className="font-bold">This is Dusty Crates.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </>
  );
};

export default About;
