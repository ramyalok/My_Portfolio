import { Award, Brain, GraduationCap } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import Section from './Section.jsx'
import { ai, education, experience, highlights, skills } from '../data/portfolio.js'

export function About() {
  const reduceMotion = useReducedMotion()

  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
          className="glass space-y-4 p-6 text-base leading-7 text-muted shadow-lg shadow-black/10 sm:p-8 sm:text-lg"
        >
          <p>
            I am a BCA graduate from Ethiraj College for Women, Chennai, with a
            strong interest in full-stack web development. I have hands-on
            experience building applications using React.js, Node.js,
            Express.js, and MongoDB, with skills in REST APIs, CRUD operations,
            and JWT authentication.
          </p>
          <p>
            I enjoy developing responsive, user-friendly applications and
            continuously exploring new technologies. I am currently expanding my
            knowledge of AI integration and cloud technologies, with the goal of
            building scalable and impactful solutions as a Full Stack Developer.
          </p>
        </motion.div>
        <ul className="grid grid-cols-2 gap-3">
          {highlights.map((h, index) => (
            <motion.li
              key={h}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              className="glass grid min-h-24 place-items-center p-5 text-center text-base font-medium shadow-lg shadow-black/10 transition-colors hover:border-accent sm:text-lg"
            >
              {h}
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
export function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, index) => (
          <motion.div
            key={g.group}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : (index % 3) * 0.08 }}
            className="glass p-6 shadow-lg shadow-black/10 transition-colors hover:border-accent"
          >
            <h3 className="mb-4 text-lg font-semibold sm:text-xl">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">{g.items.map((i) => <li key={i} className="badge text-sm sm:text-base">{i}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
export function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <ol className="relative ml-3 border-l border-line">
        {experience.map((e) => (
          <li key={e.role} className="pb-2 pl-8">
            <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full bg-accent" aria-hidden />
            <h3 className="text-lg font-semibold sm:text-xl">{e.role}</h3>
            <p className="mb-3 text-base text-accent">{e.period}</p>
            <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-muted sm:text-lg">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
export function AISection() {
  return (
    <Section id="ai" title={ai.title}>
      <p className="max-w-3xl text-base leading-7 text-muted sm:text-lg">{ai.text}</p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {ai.learning.map((l) => <li key={l} className="glass flex items-center gap-2 px-4 py-3 text-base sm:text-lg"><Brain size={18} className="shrink-0 text-violet" />{l}</li>)}
      </ul>
      <p className="mt-6 text-base text-muted">These are active learning areas. AI project showcase coming soon.</p>
    </Section>
  )
}
export function Education() {
  const { degree, certs } = education
  return (
    <Section id="education" title="Education & Certifications">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="glass p-5">
          <GraduationCap className="mb-3 text-accent" />
          <h3 className="font-medium">{degree.name}</h3>
          <p className="text-sm text-muted">{degree.school}</p>
          <p className="mt-2 text-sm text-muted">{degree.period} · GPA {degree.gpa}</p>
        </div>
        {certs.map((c) => (
          <div key={c.name} className="glass flex flex-col p-5">
            <Award className="mb-3 text-violet" />
            <h3 className="font-medium">{c.name}</h3>
            <p className="text-sm text-muted">{c.issuer}</p>
            <p className="mt-2 text-sm text-muted">{c.period}</p>
            {c.url
              ? <a href={c.url} target="_blank" rel="noreferrer" className="btn-ghost mt-4 self-start">View certificate</a>
              : <span className="btn-ghost mt-4 cursor-not-allowed self-start opacity-50" aria-disabled="true">View certificate</span>}
          </div>
        ))}
      </div>
    </Section>
  )
}
