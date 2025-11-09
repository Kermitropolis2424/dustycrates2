import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const TheCipher = () => {
  const articles = [
    {
      title: "HAS SAMPLING BECOME A LOST ART?",
      author: "BY DJ SHADOW",
      content: [
        { type: 'p', text: "Let's be clear: a 'type beat' is not sampling. Dragging a pre-made loop into a DAW is not sampling. What we're witnessing today isn't the evolution of sampling; it's the gentrification of it. The art form born from crate-digging, from hours spent hunched over a dusty turntable looking for that perfect, obscure one-second drum break, has been replaced by a soulless, paint-by-numbers process. Word is bond, it's wack." },
        { type: 'p', text: "True sampling, the art practiced by pioneers like Pete Rock, DJ Premier, and J Dilla, was an act of transformation. It was about taking a forgotten piece of music and giving it new life, re-contextualizing it into something completely new. Think about DJ Shadow's *Endtroducing.....*—an entire album built from nothing but other people's records, yet it sounded like nothing else on earth. That's alchemy. That's art. Contrast that with today's landscape, where 'interpolation'—simply re-playing a famous melody—is celebrated as creative genius. It's not. It's a shortcut." },
        { type: 'p', text: "The problem is twofold: prohibitive sample clearance laws have made true sampling a legal minefield, and technology has made it too easy to sound 'good enough' without any real effort or musical knowledge. The result is a generation of producers who are more like assemblers than artists. They're not digging in the crates; they're clicking through folders. The soul, the history, and the happy accidents that came from the physical act of digging are gone. And until we value that process again, we're stuck with a lot of beats that have the right sound but no soul. Deadass." }
      ]
    },
    {
      title: "THE 5TH ELEMENT: WHY 'KNOWLEDGE' IS HIP-HOP'S FORGOTTEN PILLAR",
      author: "BY RASHID JOHNSON",
      content: [
        { type: 'quote', text: "Most heads will tell you hip-hop has four elements. They're wrong. It has five, and the fifth—Knowledge of Self—is the one we forgot. And that might be killing the culture, deadass." },
        { type: 'p', text: "When Afrika Bambaataa and the Universal Zulu Nation codified hip-hop, they weren't just listing art forms; they were outlining a philosophy for survival. Knowledge of Self, rooted in the teachings of groups like the Five-Percent Nation, was the foundation. It was about understanding your history, your place in the world, and knowing you were a king or a god even when society treated you like a criminal. For young Black and Latino kids in a burning Bronx, this wasn't an abstract idea; it was armor." },
        { type: 'p', text: "This element gave early hip-hop its purpose. When Grandmaster Flash and the Furious Five dropped 'The Message,' it wasn't just a song—it was a sociological document. When KRS-One called himself 'The Teacher,' he meant it. Public Enemy's 'Fight the Power' was a direct call to action, fueled by a deep Knowledge of Self. But somewhere along the line, we lost the plot. Hip-hop became about flexing, about chains and cars, about surface-level success. We forgot to ask: what are you saying? What knowledge are you dropping?" },
        { type: 'p', text: "Some artists still carry this torch. Kendrick Lamar's *To Pimp a Butterfly* is a masterclass in the fifth element. J. Cole and Rapsody consistently weave knowledge into their bars. But they are the exception in a landscape dominated by mumble-rappers and brand ambassadors. Without this fifth element, MCing is just words. DJing is just noise. Breaking is just acrobatics. Graffiti is just vandalism. It's the knowledge that makes it all revolutionary." },
        { type: 'quote', text: "So next time someone tells you hip-hop has four elements, correct them. Tell them about the fifth. Because without it, we're not building culture—we're just making noise. Word is bond." }
      ]
    }
  ].reverse();

  return (
    <>
      <Helmet>
        <title>The Cipher - Dusty Crates</title>
        <meta name="description" content="Opinion, commentary, and cultural criticism from hip-hop's most passionate voices." />
      </Helmet>

      <main className="container mx-auto px-2 py-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="gray-bg text-white p-3 mb-4">
            <h1 className="text-5xl md:text-6xl mb-1">THE CIPHER</h1>
            <p className="text-lg georgia-font uppercase tracking-widest">WHERE OPINIONS MEET KNOWLEDGE</p>
          </div>
          
          <div className="space-y-6">
            {articles.map((article, index) => (
              <article key={index} className="magazine-box">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-5xl mb-3 leading-tight">{article.title}</h2>
                  <p className="text-sm mb-4 text-gray-600 georgia-font">{article.author}</p>
                  
                  <div className="space-y-3 text-lg leading-relaxed georgia-font">
                    {article.content.map((item, i) => {
                      if (item.type === 'quote') {
                        return (
                          <p key={i} className="text-2xl font-bold border-l-4 border-red-accent pl-3 italic">
                            {item.text}
                          </p>
                        );
                      }
                      return <p key={i}>{item.text}</p>;
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </main>
    </>
  );
};

export default TheCipher;
