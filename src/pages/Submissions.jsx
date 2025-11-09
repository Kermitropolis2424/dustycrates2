import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const Submissions = () => {
  return (
    <>
      <Helmet>
        <title>Submission Guidelines - Dusty Crates</title>
        <meta name="description" content="Want to contribute to Dusty Crates? Check out our submission guidelines for articles, reviews, and more." />
      </Helmet>

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-black text-white p-6 mb-8">
            <h1 className="text-5xl md:text-6xl impact-font mb-2">SUBMISSION GUIDELINES</h1>
            <p className="text-lg">DROP KNOWLEDGE, NOT NONSENSE</p>
          </div>

          <article className="magazine-box max-w-3xl mx-auto p-6">
            <h2 className="text-4xl mb-4">WANT TO CONTRIBUTE?</h2>
            <div className="space-y-4 georgia-font text-lg">
              <p>Dusty Crates is always on the hunt for authentic voices who live and breathe hip-hop culture. If you've got a story to tell, a review to drop, or an opinion that needs to be heard, we're listening. But don't come with that wackness—we're looking for substance, knowledge, and that true-school flavor.</p>
              
              <h3 className="text-2xl impact-font mt-6 mb-2">WHAT WE'RE LOOKING FOR:</h3>
              <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong>Feature Articles:</strong> Deep dives into hip-hop history, artist profiles, cultural analyses. (800-1500 words)</li>
                <li><strong>Album Reviews:</strong> Critical takes on classic or new releases. Must be opinionated but fair. (400-800 words)</li>
                <li><strong>Opinion Pieces:</strong> Strong, well-argued editorials on the state of hip-hop. (500-1000 words)</li>
                <li><strong>Photography/Art:</strong> Gritty, authentic visuals that capture the essence of the culture.</li>
              </ul>

              <h3 className="text-2xl impact-font mt-6 mb-2">THE VIBE:</h3>
              <p>Think 90's Source magazine. Authoritative, gritty, knowledgeable, and unapologetically hip-hop. No fluff, no corporate jargon. Just real talk for real heads.</p>

              <h3 className="text-2xl impact-font mt-6 mb-2">HOW TO SUBMIT:</h3>
              <p>Send your pitches or completed works to <span className="text-red-accent font-bold">submissions@dustycrates.com</span>. Include a brief bio and any relevant portfolio links. We'll get back to you if your submission is on point.</p>
              <p>And remember, for all you aspiring MCs and producers, don't forget to check out our <a href="/" className="text-red-accent underline hover:no-underline">Unsigned Hype</a> section on the homepage. The mic is always open for raw talent.</p>
              <p>Word up!</p>
            </div>
          </article>
        </motion.div>
      </main>
    </>
  );
};

export default Submissions;
