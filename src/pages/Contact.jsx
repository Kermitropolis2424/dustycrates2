import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contact - Dusty Crates</title>
        <meta name="description" content="Get in touch with the Dusty Crates crew. For inquiries, feedback, or just to chop it up." />
      </Helmet>

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-black text-white p-6 mb-8">
            <h1 className="text-5xl md:text-6xl impact-font mb-2">CONTACT</h1>
            <p className="text-lg">CHOP IT UP WITH THE CREW</p>
          </div>

          <article className="magazine-box max-w-3xl mx-auto p-6">
            <h2 className="text-4xl mb-4">GET IN TOUCH</h2>
            <div className="space-y-4 georgia-font text-lg">
              <p>Word up, heads! Got a question, a hot take, or just wanna show some love? The Dusty Crates team is always down to connect with the true school.</p>
              <p>For general inquiries, feedback, or if you just wanna talk shop about the culture, hit us up at:</p>
              <p className="text-red-accent font-bold text-xl">info@dustycrates.com</p>
              <p>We're always on the lookout for fresh perspectives and dope content. If you're a writer, photographer, or artist looking to contribute, check out our <a href="/submissions" className="text-red-accent underline hover:no-underline">Submission Guidelines</a> page for more details.</p>
              <p>Stay true to the game, and we'll catch you on the flip side!</p>
            </div>
          </article>
        </motion.div>
      </main>
    </>
  );
};

export default Contact;
