import { BookOpen, Cookie, MoonStar, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LanyardBadge } from '../components/ui/LanyardBadge';
import { PROFILE } from '../data/profile';
import './AboutPage.css';

const UNIVERSE = [
  {
    number: '01',
    category: 'ON THE SHELF',
    title: 'Shatter Me',
    note: 'A favorite book and a reliable “one more chapter” trap.',
    icon: BookOpen,
  },
  {
    number: '02',
    category: 'ON THE SCREEN',
    title: 'Attack on Titan',
    note: 'A story world that has stayed in her head long after watching.',
    icon: Sparkles,
  },
  {
    number: '03',
    category: 'IN THE KITCHEN',
    title: 'Fresh cookies',
    note: 'The best kind of experiment is one you can share warm.',
    icon: Cookie,
  },
  {
    number: '04',
    category: 'IN THE COMIC STACK',
    title: 'Spider-Man',
    note: 'Favorite hero. More Marvel comics are always welcome.',
    icon: MoonStar,
  },
];

const FACTS = [
  {
    title: 'Definitely a night owl',
    detail: 'The quiet hours are her favorite time to read, think, and let ideas wander.',
  },
  {
    title: 'A professional daydreamer',
    detail: 'One small “what if?” can turn into a thousand imagined scenarios.',
  },
  {
    title: 'Always up for a new thing',
    detail: 'A new flavor, a new story, or an unexpected detour is usually worth a try.',
  },
];

const EXPLORING = [
  'A book outside her usual genre',
  'A new restaurant and something unfamiliar from the menu',
  'More Marvel comics',
];

const STICKERS = [
  { icon: '📚', label: 'one more chapter' },
  { icon: '🍪', label: 'cookie break' },
  { icon: '🌙', label: 'night owl' },
  { icon: '✨', label: 'what if...' },
];

function SectionHeading({ eyebrow, title, note, theme }) {
  return (
    <div className="about-heading">
      <div>
        <p className="about-eyebrow" style={{ color: theme.secondary }}>
          {eyebrow}
        </p>
        <h2 className="about-title">{title}</h2>
      </div>
      {note && <p className="about-heading__note">{note}</p>}
    </div>
  );
}

function Reveal({ children, className = '', delay = 0, reduceMotion }) {
  return (
    <motion.section
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
}

export function AboutPage({ theme }) {
  const reduceMotion = useReducedMotion();
  const firstName = PROFILE.name.split(' ')[0];

  return (
    <main className="about-page">
      <Reveal
        className="about-hero"
        reduceMotion={reduceMotion}
      >
        <div className="about-hero__copy">
          <p className="about-eyebrow" style={{ color: theme.secondary }}>
            a little beyond the pixels
          </p>
          <h1 className="about-hero__title">
            Beyond the
            <br />
            <span style={{ color: theme.secondary }}>Interface.</span>
          </h1>
          <p className="about-hero__intro">
            {firstName} is a reader, a cookie-baker, and a collector of
            “what-if?” thoughts. She can lose an evening to a good story, then
            spend the next one imagining all the ways it could have gone.
          </p>
          <p className="about-hero__aside">
            Usually up late. Usually one chapter away from sleep.
          </p>
          <div className="about-sticker-cluster" aria-hidden="true">
            {STICKERS.map(({ icon, label }) => (
              <span className="about-sticker" key={label}>
                <span>{icon}</span>
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="about-hero__lanyard">
          <LanyardBadge theme={theme} />
        </div>
      </Reveal>

      <Reveal className="about-section" reduceMotion={reduceMotion}>
        <SectionHeading
          eyebrow="the tabs she never closes"
          title="A Mind Full of Tabs"
          note="A few familiar thoughts from the background noise."
          theme={theme}
        />
        <div className="about-thoughts">
          <article className="about-thought">
            <span className="about-thought__index" style={{ color: theme.secondary }}>
              01
            </span>
            <h3>“I’ll just read one more.”</h3>
            <p>A very optimistic estimate of how the night is going to end.</p>
          </article>
          <article className="about-thought">
            <span className="about-thought__index" style={{ color: theme.secondary }}>
              02
            </span>
            <h3>“But what if…?”</h3>
            <p>One little idea opens a dozen doors, and she wants to peek through all of them.</p>
          </article>
        </div>
      </Reveal>

      <Reveal className="about-section" reduceMotion={reduceMotion}>
        <SectionHeading
          eyebrow="a few things she keeps close"
          title="My Little Universe"
          note="Books, stories, and small comforts that make a day feel like hers."
          theme={theme}
        />
        <div className="about-universe">
          {UNIVERSE.map(({ number, category, title, note, icon: Icon }) => (
            <article className="about-universe__item" key={number}>
              <span className="about-universe__number">{number}</span>
              <div className="about-universe__content">
                <p className="about-universe__category" style={{ color: theme.secondary }}>
                  {category}
                </p>
                <h3>{title}</h3>
                <p>{note}</p>
              </div>
              <Icon
                aria-hidden="true"
                className="about-universe__icon"
                style={{ color: theme.secondary }}
                strokeWidth={1.5}
              />
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="about-section" reduceMotion={reduceMotion}>
        <SectionHeading
          eyebrow="small details, no big reveal"
          title="Random Things About Me"
          note="Open a note for the footnote."
          theme={theme}
        />
        <div className="about-facts">
          {FACTS.map((fact, index) => (
            <details className="about-fact" key={fact.title}>
              <summary>
                <span className="about-fact__index" style={{ color: theme.secondary }}>
                  0{index + 1}
                </span>
                <span>{fact.title}</span>
                <span className="about-fact__plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{fact.detail}</p>
            </details>
          ))}
        </div>
      </Reveal>

      <Reveal className="about-section about-exploring" reduceMotion={reduceMotion}>
        <SectionHeading
          eyebrow="next on the list"
          title="Currently Exploring"
          theme={theme}
        />
        <ul className="about-exploring__list">
          {EXPLORING.map((item, index) => (
            <li key={item}>
              <span style={{ color: theme.secondary }}>0{index + 1}</span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="about-ending" reduceMotion={reduceMotion}>
        <p className="about-eyebrow" style={{ color: theme.secondary }}>
          page saved. story ongoing.
        </p>
        <h2>To Be Continued...</h2>
        <p>
          There are always more stories to find, places to try, and ideas to
          follow. That is the fun part.
        </p>
      </Reveal>
    </main>
  );
}
