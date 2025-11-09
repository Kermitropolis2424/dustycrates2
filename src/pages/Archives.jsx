import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const Archives = () => {
  const articles = [
    {
      title: "THE REVOLUTION WILL NOT BE SAMPLED: PUBLIC ENEMY & THE BOMB SQUAD",
      author: "BY JAKE SERNA",
      image: "https://images.unsplash.com/photo-1593113646773-69316952a975",
      imageAlt: "Public Enemy performing on stage, high-contrast black and white",
      content: [
        "Before Public Enemy, hip-hop production was about finding the perfect loop. After Public Enemy, it was about creating a damn symphony of noise. The masterminds behind this sonic revolution were The Bomb Squad—Hank Shocklee, Keith Shocklee, and Chuck D himself. Their work on albums like *It Takes a Nation of Millions to Hold Us Back* (1988) and *Fear of a Black Planet* (1990) wasn't just production; it was sonic warfare.",
        "The Bomb Squad's technique was a controlled chaos. They layered dozens of tiny, un-cleared samples—James Brown horn squeals, political speeches, sirens, industrial noise, and obscure funk riffs—into a dense, chaotic wall of sound. This wasn't about a clean loop. It was about creating a feeling of urgency and alarm, mirroring the political tension of the era. Hank Shocklee famously described their sound as 'organized noise.' They used the E-mu SP-1200 not just for drums, but as a collage tool, painting with sound fragments. The result was production that was as confrontational and politically charged as Chuck D's lyrics. Word is bond, it was the sound of a generation on edge.",
        "This style had a massive influence but was nearly impossible to replicate, partly because of the sheer musical knowledge required to weave so many disparate sounds together, and partly because it was a legal nightmare. The sheer volume of samples made albums like *Nation of Millions* a landmark that could never be created today in the litigious world of music clearances. They didn't just break the rules of sampling; they rewrote the whole book, creating a sound that was aggressive, intellectual, and undeniably black. They weren't just making beats; they were building worlds. Deadass."
      ]
    },
    {
      title: "ANATOMY OF A RIVALRY: EAST COAST VS. WEST COAST",
      author: "BY SOREN BAKER",
      image: "https://images.unsplash.com/photo-1627841129329-37f37f3080d7",
      imageAlt: "A split image of the Brooklyn Bridge and a California palm tree-lined street",
      content: [
        "The East Coast vs. West Coast rivalry wasn't just a media story; it was a devastating civil war within hip-hop that cost the culture its two greatest voices. It started as playground insults and ended in tragedy. To understand it, you have to trace the timeline.",
        "The first real shot was fired in 1991 when Bronx rapper Tim Dog dropped 'F*ck Compton,' a blistering diss track aimed at the rising dominance of N.W.A. and West Coast gangsta rap. The track was a direct response to what many New Yorkers felt was a coastal shift in hip-hop's balance of power. For a few years, it was just lyrical sparring. But things turned serious at the 1995 Source Awards. Suge Knight, CEO of Death Row Records, took the stage and threw a direct shot at Bad Boy Records CEO Sean 'Puffy' Combs, saying, 'Any artist out there that wanna be an artist and wanna stay a star... come to Death Row!' The room, filled with artists from both coasts, felt the tension immediately.",
        "The conflict then escalated into a full-blown war on wax. Tupac Shakur, newly signed to Death Row after being bailed out of jail by Suge Knight, released 'Hit 'Em Up' in 1996. It was arguably the most vicious diss track in history, aimed directly at The Notorious B.I.G., Bad Boy, and a host of other New York artists. In the song, Tupac claimed he had slept with Biggie's wife, Faith Evans, a line that crossed all boundaries of lyrical beef. The response from the East Coast was more subliminal, with tracks like Jay-Z's 'Brooklyn's Finest' (featuring Biggie) repping their home turf.",
        "The violence became terrifyingly real on September 7, 1996, when Tupac Shakur was shot in a drive-by shooting in Las Vegas. He died six days later on September 13. His murder has never been solved. Just six months later, on March 9, 1997, The Notorious B.I.G. was killed in a similar drive-by shooting in Los Angeles after leaving a Vibe magazine party. His murder also remains unsolved. The deaths of hip-hop's two brightest stars brought a sobering end to the conflict, forcing the culture to look in the mirror and question how it all went so wrong. The 'beef' was over, but the cost was immeasurable."
      ]
    },
    {
      title: "THE ARCHITECT: HOW RAKIM REVOLUTIONIZED MCING",
      author: "BY BRIAN COLEMAN",
      image: "https://images.unsplash.com/photo-1618231229748-477d4c1569a9",
      imageAlt: "A vintage microphone in a recording studio, grainy black and white",
      content: [
        "Before 1987, rapping was largely a series of simple A-A-B-B rhymes delivered with loud, boastful energy. It was the era of 'nursery rhyme' flows. Then, a kid from Wyandanch, Long Island, named Rakim Allah grabbed the mic, and everything changed. With the release of *Paid in Full*, his debut album with Eric B., Rakim single-handedly elevated the art of MCing from a craft to a science.",
        "Rakim's revolution was technical. He introduced the world to internal rhyming, placing complex rhyme patterns inside the bars, not just at the end. Listen to 'I Know You Got Soul': 'I'm the R-A-K-I-M, if I wasn't, then why would I say I am?' This was a total departure from the end-rhyme dependence of his peers. He treated rapping like a jazz solo, using a smooth, methodical, and almost conversational delivery that stood in stark contrast to the shouting style of his predecessors like Run-D.M.C. He rarely swore, relying instead on his 'deadly,' Five-Percent-Nation-inspired vocabulary and intellectual confidence.",
        "His influence was immediate and total. Virtually every great MC who came after him, from Nas to Kendrick Lamar, owes a debt to the blueprint Rakim created. He was the first to make lyricism a true art form, proving that what you said and how you said it were equally important. He ended the old school and ushered in the golden era. Props to The God MC. He didn't just raise the bar; he *was* the bar."
      ]
    },
    {
      title: "MORE THAN A BEAT: THE SP-1200 & MPC-60",
      author: "BY DAVID MA",
      image: "https://images.unsplash.com/photo-1646848535816-dcbd010a2c5e",
      imageAlt: "SP-1200 and MPC-60 drum machines, high-contrast black and white",
      content: [
        "In the hall of fame of beat machines, two stand above all: the E-mu SP-1200 and the Akai MPC-60. These weren't just tools—they were instruments that gave the culture its sound. Word is bond, to get their impact is to get how hip-hop went from party music to high art.",
        "The SP-1200 (1987) was a beast of limits. Only 10 seconds of sample time and 12-bit grit forced producers to be ill. But those limits were its strength. The SP's signature crunch became the sonic fingerprint of the golden era. Pete Rock used it for the warm, jazzy sound of 'T.R.O.Y.' He gave it mad flavor.",
        "Then the MPC-60 dropped in '88, and the game changed again. Roger Linn's masterpiece had 16 pads and a swing that felt human. The MPC let you play beats, not just program them. J Dilla took the MPC to places Linn never imagined. His off-kilter, drunk-drummer style—the 'Dilla feel'—came from knowing that machine inside and out. Q-Tip used it to create the jazz-rap fusion of A Tribe Called Quest, proving hip-hop could be smooth without losing its edge. Today's producers still chase that sound, but most of their stuff is wack. These machines are monuments to a time when limits bred innovation. Deadass."
      ]
    },
    {
      title: "WHEN THE BRONX WAS BURNING: HIP-HOP'S TRUE BIRTH",
      author: "BY KENDRA WILLIAMS",
      image: "https://images.unsplash.com/photo-1585586767780-e7576689a043",
      imageAlt: "1970s Bronx burning buildings, saturated color filter",
      content: [
        "To get hip-hop, you have to get the Bronx in the 70s. Not the gentrified, coffee-shop Bronx—the burning, forgotten Bronx NYC had written off. This was systematic destruction, and from those ashes rose the most important culture of the 20th century. It started with Robert Moses' Cross-Bronx Expressway, which tore communities apart. Landlords started burning their own buildings for insurance money. 'The Bronx is burning' was literal.",
        "But in that crucible, creativity exploded. On Aug 11, 1973, at 1520 Sedgwick Ave, DJ Kool Herc threw a party that changed everything. He brought the breakbeat. Afrika Bambaataa took it further, founding the Universal Zulu Nation to turn street energy into something positive. Then came Grandmaster Flash, the technician who turned turntables into an instrument. Hip-hop was a direct response to the social rot. It was survival. It was kids with nothing saying 'we exist, we matter.' And the world had no choice but to listen."
      ]
    }
  ].reverse();

  return (
    <>
      <Helmet>
        <title>The Archives - Dusty Crates</title>
        <meta name="description" content="Deep dives into hip-hop history, exploring the culture's most important moments, albums, and innovations." />
      </Helmet>

      <main className="container mx-auto px-2 py-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-black text-white p-3 mb-4">
            <h1 className="text-5xl md:text-6xl mb-1">THE ARCHIVES</h1>
            <p className="text-lg georgia-font uppercase tracking-widest">DEEP DIVES INTO HIP-HOP HISTORY</p>
          </div>
          
          <div className="space-y-4">
            {articles.map((article, index) => (
              <article key={index} className="magazine-box">
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="md:col-span-1">
                    <img alt={article.imageAlt} className="w-full h-full object-cover image-filter" src={article.image} />
                  </div>
                  <div className="md:col-span-2">
                    <h2 className="text-4xl mb-2">{article.title}</h2>
                    <p className="text-sm mb-3 text-gray-600 georgia-font">{article.author}</p>
                    
                    <div className="space-y-3 georgia-font">
                      {article.content.map((p, i) => <p key={i}>{p}</p>)}
                    </div>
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

export default Archives;
