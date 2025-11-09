import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MicRating from '@/components/MicRating';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Dusty Crates - The Official Record of Hip-Hop Culture</title>
        <meta name="description" content="The digital magazine and online archive dedicated to authentic hip-hop history, breaking news, and deep cultural appreciation." />
      </Helmet>

      <main className="container mx-auto px-2 py-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Main Feature */}
          <section className="magazine-box mb-4 bg-black text-white">
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <img alt="DJ Premier working on his MPC in the studio, with a gritty film grain effect" className="w-full h-full object-cover image-filter-color" src="https://images.unsplash.com/photo-1575430968573-0c0054c7c51f" />
              </div>
              <div className="p-2">
                <h2 className="text-4xl md:text-5xl mb-2 leading-none">
                  BACK TO THE LAB: HOW PREMO'S PRODUCTION DEFINED THE SOUND OF NEW YORK
                </h2>
                <p className="text-sm mb-2 text-gray-400 georgia-font">BY MARCUS REEVES</p>
                <div className="space-y-3 text-base georgia-font">
                  <p>
                    Word is bond, when you think about the golden era, you're really thinking about the sound of DJ Premier. From the grimy streets of Brooklyn to the project hallways of Queens, Primo's signature boom-bap was the deadass heartbeat of New York City in the 90s. His production wasn't just music—it was architecture, building entire worlds out of dusty jazz samples and drums that hit like a fist.
                  </p>
                  <p>
                    Premier's genius was in keeping it simple. While other producers were layering sounds like they were building skyscrapers, Primo stripped everything down to its raw essence. A chopped horn loop. A snare that cracked like a whip. A bassline that rumbled through your chest. This was minimalism as maximalism, proving that less was more when your skills were on point.
                  </p>
                  <p>
                    Working with legends like Gang Starr, Nas, and Jay-Z, Premier created a sonic template that defined an entire era. His scratches weren't just transitions—they were punctuation, exclamation points in the hip-hop narrative. Every "YEAH BOY" scratch told you exactly who was behind the boards. That's mad flavor.
                  </p>
                  <p>
                    Today's producers still chase that Primo sound, but most of it is wack. Because it wasn't just about the SP-1200—it was about understanding that production is storytelling. And Premier? He's one of the greatest storytellers the culture has ever known. Period.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Main Content Area */}
            <div className="md:col-span-9">
              <div className="grid md:grid-cols-3 gap-3">
                {/* Column 1: Fresh Produce */}
                <div className="magazine-box">
                  <h3 className="text-2xl bg-red-accent text-white p-1 mb-3 text-center">FRESH PRODUCE</h3>
                  
                  <article className="mb-4 pb-4 border-b border-black">
                    <h4 className="text-xl mb-1">NAS & WU-TANG ANNOUNCE 'NY STATE OF MIND' 2026 WORLD TOUR</h4>
                    <p className="text-sm georgia-font">
                      In the biggest tour news in a decade, Nas and the Wu-Tang Clan are linking up for a 50-city world tour celebrating NY's golden era. The "NY State of Mind" tour kicks off in Queensbridge, and the word is they're performing Illmatic and 36 Chambers in full. Props.
                    </p>
                  </article>

                  <article className="mb-4 pb-4 border-b border-black">
                    <h4 className="text-xl mb-1">REMEMBERING MF DOOM: THE SUPERVILLAIN'S LYRICAL GENIUS</h4>
                    <p className="text-sm georgia-font">
                      Five years after his passing, MF DOOM's influence is stronger than ever. A new doc explores the masked villain's complex wordplay and the mystery he cultivated. From Zev Love X to the metal-faced menace, DOOM proved true artistry is forever.
                    </p>
                  </article>

                  <article>
                    <h4 className="text-xl mb-1">NEW DOC CHARTS THE RISE AND FALL OF DEATH ROW</h4>
                    <p className="text-sm georgia-font">
                      "The Row" premieres next month, giving an inside look at the label that defined West Coast gangster rap. With new interviews from Snoop and Kurupt, it's a cautionary tale about how Suge Knight's empire rose and crumbled.
                    </p>
                  </article>
                </div>

                {/* Column 2: The Archives */}
                <div className="magazine-box">
                  <h3 className="text-2xl bg-black text-white p-1 mb-3 text-center">THE ARCHIVES</h3>
                  
                  <article className="mb-4 pb-4 border-b border-black">
                    <img alt="Nas recording Illmatic in a vintage studio, black and white" className="w-full h-32 object-cover mb-2 image-filter" src="https://images.unsplash.com/photo-1695132315465-8e8682b49f47" />
                    <h4 className="text-xl mb-1">THE MAKING OF ILLMATIC: AN ORAL HISTORY</h4>
                    <p className="text-sm mb-1 georgia-font">
                      Inside the sessions that created a masterpiece. Hear from Premo, Pete Rock, and Large Pro on the magic of recording with a 19-year-old Nas who was about to change the game.
                    </p>
                    <Link to="/archives" className="text-red-accent font-bold text-sm hover:underline georgia-font">
                      READ MORE →
                    </Link>
                  </article>

                  <article>
                    <img alt="Queensbridge vs. The Bronx hip-hop rivalry, grainy photo" className="w-full h-32 object-cover mb-2 image-filter-color" src="https://images.unsplash.com/photo-1599736348797-b199ec25bc65" />
                    <h4 className="text-xl mb-1">QUEENSBRIDGE VS. THE BRONX: SETTLING THE 'BRIDGE WARS'</h4>
                    <p className="text-sm mb-1 georgia-font">
                      The beef between MC Shan and KRS-One wasn't just bragging rights—it was for the soul of hip-hop. We break down the battle that defined an era and ask: who really won?
                    </p>
                    <Link to="/archives" className="text-red-accent font-bold text-sm hover:underline georgia-font">
                      READ MORE →
                    </Link>
                  </article>
                </div>

                {/* Column 3: The Cipher */}
                <div className="magazine-box">
                  <h3 className="text-2xl gray-bg text-white p-1 mb-3 text-center">THE CIPHER</h3>
                  
                  <article>
                    <h4 className="text-xl mb-2">IS LYRICISM DEAD?</h4>
                    <p className="text-sm italic mb-2 georgia-font">BY JAMAL GREENE</p>
                    <p className="text-sm mb-2 georgia-font">
                      Let's keep it a hundred: something got lost between Rakim's "Follow the Leader" and whatever's topping the charts today. I'm not saying all modern rap is wack, but when you compare the pen game of a Nas or a Black Thought to what passes for bars now, it's like Picasso vs. a paint-by-numbers kit.
                    </p>
                    <p className="text-sm georgia-font">
                      The golden era was about saying something. Every line had weight. When Rakim said "It ain't where you're from, it's where you're at," that was philosophy. Today's artists make "vibe music." Cool. But don't call it lyricism. We got too many rappers and not enough MCs. Deadass.
                    </p>
                  </article>
                </div>
              </div>
            </div>

            {/* Sidebar Area */}
            <div className="md:col-span-3 space-y-4">
              <aside className="magazine-box bg-red-accent text-white">
                <h3 className="text-3xl mb-2 text-center">5 MIC REVIEWS</h3>
                <div className="border-t-2 border-white pt-2">
                  <img alt="Kendrick Lamar Mr. Morale album cover aesthetic, saturated colors" className="w-full h-40 object-cover mb-2 image-filter-color" src="https://images.unsplash.com/photo-1674704740401-c90d7776444c" />
                  <h4 className="text-xl mb-1">KENDRICK LAMAR - MR. MORALE & THE BIG STEPPERS</h4>
                  <div className="mb-2">
                    <MicRating rating={4.5} />
                  </div>
                  <p className="text-sm leading-snug georgia-font">
                    K-Dot's fifth album is a therapy session, and it's what hip-hop needed. This ain't another 'good kid'. It's a raw look at trauma and healing. The production is adventurous, blending jazz and soul that keeps you off-balance. "N95" shows his skill, but "Mother I Sober" shows his soul. It's not an easy listen, but the best art rarely is. Kendrick's pen is still on point, proving why he's this generation's most important voice.
                  </p>
                </div>
              </aside>

              <aside className="magazine-box bg-black text-white">
                <h3 className="text-3xl mb-2 text-center text-red-accent">UNSIGNED HYPE</h3>
                <div className="border-t-2 border-gray-700 pt-2">
                  <p className="text-sm leading-snug georgia-font">
                    The future of the culture starts here. "Unsigned Hype" is our permanent space dedicated to the raw talent grinding in the underground. We're looking for the next lyricist, the next visionary producer, the next voice that needs to be heard. This ain't about co-signs or streaming numbers. This is about pure, unadulterated skill. Think you have what it takes? Hit up our submissions page. The mic is open.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </motion.div>
      </main>
    </>
  );
};

export default Home;
