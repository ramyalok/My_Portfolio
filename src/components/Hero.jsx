import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, Download, Server, Sparkles, Code2 } from 'lucide-react'
import { heroSkills, profile } from '../data/portfolio.js'

const floaters = [
  { Icon: Code2, pos: 'left-2 top-10', d: 0 }, { Icon: Server, pos: 'right-0 top-24', d: 0.6 },
  { Icon: Database, pos: 'left-6 bottom-12', d: 1.2 }, { Icon: Sparkles, pos: 'right-8 bottom-4', d: 1.8 },
]
export default function Hero() {
  const [imgOk, setImgOk] = useState(true)
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-2"
    >
      <div
        className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <p className="mb-4 text-lg font-semibold tracking-wide text-accent">
          HELLO, I'M RAMYA K
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Building Modern Web Applications with MERN Stack &amp; AI.
        </h1>
        <p className="mt-5 max-w-xl text-muted">
          I am a Full Stack Developer passionate about building responsive,
          scalable, and user-friendly web applications. I enjoy transforming
          ideas into functional digital experiences using modern technologies.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {heroSkills.map((s) => (
            <li key={s} className="badge text-sm sm:text-base">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">
            View My Projects
          </a>
          <a href={profile.resume} download className="btn-ghost">
            <Download size={16} />
            Download Resume
          </a>
          <a href="#contact" className="btn-ghost">
            Contact Me
          </a>
        </div>
      </motion.div>
      <div className="relative mx-auto h-64 w-64 max-w-full sm:h-80 sm:w-80 lg:h-96 lg:w-96">
        <div className="glass absolute inset-8 grid place-items-center overflow-hidden rounded-3xl">
          {imgOk ? (
            <img
              src={profile.photo}
              alt="Ramya K"
              className="h-full w-full object-cover"
              onError={() => setImgOk(false)}
            />
          ) : (
            <span
              className="text-6xl font-bold text-accent"
              aria-label="Profile image placeholder"
            >
              RK
            </span>
          )}
        </div>
        {floaters.map(({ Icon, pos, d }) => (
          <motion.div
            key={pos}
            className={`glass absolute p-3 text-accent ${pos}`}
            aria-hidden
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: d }}
          >
            <Icon size={22} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
