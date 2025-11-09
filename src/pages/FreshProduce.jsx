import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import MicRating from '@/components/MicRating';

const FreshProduce = () => {
  const articles = [
    {
      title: "'FREEWAY' RICK ROSS VS. RICK ROSS: THE BATTLE FOR A NAME",
      author: "BY SHAWN SETARO",
      image: "https://images.unsplash.com/photo-1616529712741-23a78923a1e4",
      imageAlt: "A gavel and law books with a gritty filter",
      content: [
        "In one of hip-hop's most bizarre legal battles, rapper Rick Ross (William Leonard Roberts II) was sued by the real 'Freeway' Rick Ross, a notorious L.A. drug kingpin from the 1980s. The issue? The rapper had built his entire persona around the drug lord's name and life story. This wasn't just a nod; it was a full-scale identity appropriation. The real Rick Ross, after being released from prison in 2009, filed a copyright infringement lawsuit against the rapper for using his name.",
        "The legal battle was intense. 'Freeway' Rick Ross argued that the rapper had unfairly profited from his life story and identity, which he had a right to control. In 2013, however, a California appeals court ultimately sided with the rapper. The court ruled that the rapper's use of the name was protected by the First Amendment, citing free speech rights. The judge essentially stated that because the name had become so synonymous with the rapper's music and brand, it had taken on a new life of its own.",
        "The ruling was a landmark moment for hip-hop, raising complex questions about authenticity, art, and identity. While the rapper legally won the right to use the name, the case remains a sore spot for many old heads who feel it represents a victory of commercial fantasy over street reality. For them, it's a prime example of the culture's move away from authentic storytelling to profitable myth-making. Word is bond, the debate on who the 'real' Rick Ross is continues in the court of public opinion."
      ]
    },
    {
      title: "REWIND: 25 YEARS LATER, THE MISEDUCATION OF LAURYN HILL STILL TEACHES",
      author: "BY JOAN MORGAN",
      image: "https://images.unsplash.com/photo-1594951433722-1b1540f2495d",
      imageAlt: "A portrait of Lauryn Hill, saturated film grain effect",
      rating: 5,
      ratingText: "CERTIFIED CLASSIC",
      content: [
        "In 1998, Lauryn Hill did more than release an album—she released a cultural landmark. A quarter-century later, *The Miseducation of Lauryn Hill* is still required listening. This wasn't just a hip-hop album or an R&B album; it was a life album. It was the sound of a woman navigating love, motherhood, fame, and faith with stunning honesty. For that, it gets an undisputed 5 Mics.",
        "The album's genius is its seamless blend of hard-hitting boom-bap ('Lost Ones') and heart-wrenching soul ('Ex-Factor'). L-Boogie's pen game was on another level, dissecting relationship dynamics and social hypocrisy with a wisdom far beyond her years. The album was vulnerable before it was cool to be vulnerable. Songs like 'To Zion,' a love letter to her unborn son, were revolutionary in their sincerity, defying industry pressure to choose career over motherhood. She proved you could be a lyrical beast and a soulful poet on the same record.",
        "Its influence is immeasurable. It opened the door for a generation of artists like Drake, Kanye, and Kendrick Lamar to infuse their music with emotional complexity. It won five Grammy awards, including Album of the Year—a first for a hip-hop album. *Miseducation* wasn't just an album; it was a moment. A perfect, timeless statement that still resonates today. Word is bond."
      ]
    },
    {
      title: "ALBUM REVIEW: NAS & HIT-BOY'S KING'S DISEASE III",
      author: "BY ELLIOTT WILSON",
      image: "https://images.unsplash.com/photo-1668911299539-3833d7a8d5f3",
      imageAlt: "Nas and Hit-Boy in the studio, modern photo with a color filter",
      rating: 4,
      ratingText: "DAMN NEAR CLASSIC",
      content: [
        "Who knew that in the 2020s, one of the most consistent artists in hip-hop would be a 30-year veteran? With *King's Disease III* (2022), Nas and producer Hit-Boy completed a trilogy that stands as one of the strongest in recent memory. This album is a victory lap, but one where the runner is still sprinting. It's an easy 4 Mics.",
        "The chemistry between Nas and Hit-Boy is undeniable. Hit-Boy's production is modern but soulful, providing the perfect canvas for Nas to do what he does best: spit. On tracks like 'Thun' and 'Beef,' Nas sounds hungrier than he has in years, his lyrical dexterity on full display. Unlike the first two installments, *KD3* has no features, putting the full spotlight on Esco, and he carries the entire project with ease.",
        "So why not 5 Mics? Because while it's an excellent, cohesive album, it doesn't reinvent the wheel. It perfects a formula rather than creating a new one. It's the sound of a master at work, not a revolution. But in an era of disposable music, an album this well-crafted and lyrically dense is a gift. Props to Nas for proving that kings don't just sit on the throne—they keep building the kingdom."
      ]
    },
    {
      title: "HIP-HOP'S VINYL BOOM: WHY HEADS ARE DRIVING A RESURGENCE",
      author: "BY DAN RYS",
      image: "https://images.unsplash.com/photo-1546327375-7b19a152708a",
      imageAlt: "A stack of classic hip-hop vinyl records",
      content: [
        "In a world dominated by streaming, a surprising rebellion is taking place: the return of vinyl. And hip-hop heads are leading the charge. According to recent sales data, vinyl album sales have seen double-digit growth for over a decade, and classic hip-hop is a huge part of that trend. Albums like Nas's *Illmatic*, A Tribe Called Quest's *The Low End Theory*, and Dr. Dre's *The Chronic* are consistently among the top-selling LPs year after year.",
        "So what's behind the boom? For many, it's about tangibility. In an age where music feels disposable, owning a physical record is an act of commitment. It's about the full experience: the large-format album art, the liner notes, the ritual of dropping the needle. Crate-digging culture, the foundation of hip-hop production, is being rediscovered by a new generation. They're learning what OGs have always known: listening to an album on vinyl is a more active, deliberate experience. It's a statement against the playlist shuffle, a commitment to hearing the album as the artist intended. This ain't just nostalgia; it's a movement."
      ]
    },
    {
      title: "A TRIBE CALLED QUEST ENTERS ROCK & ROLL HALL OF FAME",
      author: "STAFF REPORT",
      image: "https://images.unsplash.com/photo-1518182170545-09ce18ef4b14",
      imageAlt: "A Tribe Called Quest mural, colorful and vibrant",
      content: [
        "The architects of jazz-rap have finally gotten their flowers. In a long-overdue move, A Tribe Called Quest was officially inducted into the Rock & Roll Hall of Fame's Class of 2024. The legendary Queens group, consisting of Q-Tip, the late Phife Dawg, Ali Shaheed Muhammad, and Jarobi White, was recognized for their groundbreaking fusion of hip-hop and jazz and their positive, afrocentric message.",
        "Their influence is undeniable. Albums like *The Low End Theory* (1991) and *Midnight Marauders* (1993) are certified classics that changed the sound and feel of hip-hop. Q-Tip, accepting the honor on behalf of the group, gave a heartfelt speech, stating, 'We are the representation of the people, so we are here for you all.' He made sure to honor the group's late member, Phife Dawg, ensuring his legacy was part of the moment. The induction solidifies Tribe's legacy not just as hip-hop pioneers, but as one of the most important musical groups of all time. Props."
      ]
    },
    {
      title: "REWIND: 30 YEARS LATER, DOES 36 CHAMBERS STILL STING?",
      author: "BY TERRENCE MOORE",
      image: "https://images.unsplash.com/photo-1602604245067-203510883a1c",
      imageAlt: "Wu-Tang Clan 36 Chambers album cover aesthetic, black and white",
      rating: 5,
      ratingText: "CERTIFIED CLASSIC",
      content: [
        "Three decades on, the question isn't if 'Enter the Wu-Tang (36 Chambers)' holds up—it's if anything since has matched its raw power. Let's be clear: this album is perfect. Not 'good for its time'—perfect. From the jump, RZA's production was grimy, claustrophobic, and sounded like it was recorded in a dungeon. Because it was.",
        "The real revolution was the concept: nine distinct MCs, each with their own style. Method Man's charisma, Raekwon's mafioso tales, Ghostface's abstract flows, GZA's precision, Deck's perfection, and ODB's beautiful chaos. It was a posse on a mission. 'C.R.E.A.M.' alone sealed their legacy. That piano loop is hip-hop history. But the lyrics—'Cash rules everything around me'—weren't a celebration; they were a documentary on survival.",
        "While other 90s albums sound dated, '36 Chambers' is timeless. The lo-fi production now sounds intentional. The kung-fu samples feel like world-building. In an era of disposable music, it demands to be heard front to back. Word is bond, it's not background music. It's a statement.",
        "VERDICT: Five mics then. Five mics now. Five mics forever. Wu-Tang is for the children, and this is the textbook. Props."
      ]
    },
    {
      title: "HIP-HOP AT 50: FROM SUBCULTURE TO SUPERPOWER",
      author: "BY ANGELA DAVIS",
      image: "https://images.unsplash.com/photo-1547686878-1aa7e5d17010",
      imageAlt: "Hip-hop 50th anniversary graffiti, saturated color",
      content: [
        "Fifty years ago, hip-hop was the voice of the voiceless in the Bronx. Today, it's the dominant force in global culture. That's a win, but it's complicated. Success came with a price. The 'realness' that once defined the culture is now a marketing strategy. The struggle that inspired the music is now content.",
        "Early hip-hop was anti-establishment by necessity. Now, it IS the establishment. Major corporations use rap to sell sneakers and soda. That's not all bad—artists should get paid. But something shifts when rebellion becomes a brand. Has the culture lost its soul in the process? As it spread globally, it gained reach but sometimes lost its specific, rooted depth.",
        "Yet, hip-hop has also become a global language of resistance, empowering marginalized people everywhere. So the question for the next 50 years is whether it can recapture that revolutionary spirit, or if success has made it too comfortable to be dangerous. Can it be both profitable and political? The jury is still out."
      ]
    }
  ].reverse();

  return (
    <>
      <Helmet>
        <title>Fresh Produce - Dusty Crates</title>
        <meta name="description" content="The latest hip-hop news, album reviews, and cultural commentary from the streets to your screen." />
      </Helmet>

      <main className="container mx-auto px-2 py-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-red-accent text-white p-3 mb-4">
            <h1 className="text-5xl md:text-6xl mb-1">FRESH PRODUCE</h1>
            <p className="text-lg georgia-font uppercase tracking-widest">NEWS, REVIEWS & WHAT'S HAPPENING NOW</p>
          </div>
          
          <div className="space-y-4">
            {articles.map((article, index) => (
              <article key={index} className="magazine-box">
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="md:col-span-1">
                    <img alt={article.imageAlt} className="w-full h-full object-cover image-filter-color" src={article.image} />
                    {article.rating && (
                      <div className="mt-2 p-2 bg-black text-white">
                        <h3 className="text-2xl mb-1 text-center">RATING</h3>
                        <div className="flex justify-center">
                          <MicRating rating={article.rating} />
                        </div>
                        <p className="text-sm mt-1 text-center georgia-font">{article.ratingText}</p>
                      </div>
                    )}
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

export default FreshProduce;
