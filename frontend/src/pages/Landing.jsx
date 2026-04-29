import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'AI Matching',
    description: 'Profile-based scoring surfaces the most relevant roles before the first introduction is made.'
  },
  {
    title: 'AI Audition',
    description: 'Emotion analysis helps production teams understand whether the performance tone aligns with the brief.'
  },
  {
    title: 'Direct Casting',
    description: 'Actors and production houses meet inside one cinematic workflow, from role post to final shortlist.'
  }
];

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-film-black text-white">
      <div className="film-strip h-10 w-full border-b border-gold/20" />
      <div className="absolute inset-0 film-grain" />
      <motion.div
        initial={{ x: '-40%', opacity: 0.4 }}
        animate={{ x: '45%', opacity: 0.8 }}
        transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        className="spotlight absolute left-0 top-16 h-[28rem] w-[28rem]"
      />

      <section className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="mb-5 text-sm uppercase tracking-[0.45em] text-gold/70">India’s cinematic casting command center</p>
          <h1 className="font-display text-5xl font-black leading-tight text-gold sm:text-6xl lg:text-7xl">
            Where Stars Are Born
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            AbhiNeta connects actors with production houses through intelligent matching, audition intelligence,
            and a casting experience designed with the drama of the silver screen.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/register?role=actor" className="rounded-2xl bg-gold px-6 py-4 text-center font-semibold text-film-black transition hover:bg-gold-light">
              I&apos;m an Actor
            </Link>
            <Link to="/register?role=production" className="rounded-2xl border border-gold/30 bg-white/5 px-6 py-4 text-center font-semibold text-gold transition hover:bg-gold/10">
              I&apos;m a Production House
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 lg:grid-cols-3 lg:px-8">
        {features.map((feature, index) => (
          <motion.article
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 * index, duration: 0.6 }}
            className="rounded-3xl border border-gold/20 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-5 h-10 w-20 rounded-full bg-gold/10" />
            <h2 className="font-display text-3xl text-white">{feature.title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/65">{feature.description}</p>
          </motion.article>
        ))}
      </section>
    </div>
  );
}
