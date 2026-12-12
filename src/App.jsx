import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useSpring, animate } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Mail, Linkedin, ArrowUpRight, Play, GraduationCap, Briefcase, Send } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts'
import { LINKS, stats, services, skills, jobs, projects, AVG_VIEWS_PER_VIDEO } from './data.js'

const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : Math.round(n)

function Counter({ to, suffix }) {
  const ref = useRef(null), inView = useInView(ref, { once: true }), [n, setN] = useState(0)
  useEffect(() => { if (inView) { const c = animate(0, to, { duration: 1.8, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) }); return () => c.stop() } }, [inView, to])
  return <span ref={ref}>{n}{suffix}</span>
}
const Reveal = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .5, delay }}>{children}</motion.div>
)

function Planner() {
  const [videos, setVideos] = useState(4), [months, setMonths] = useState(6)
  const data = Array.from({ length: months }, (_, i) => ({ m: 'M' + (i + 1), views: Math.round(videos * AVG_VIEWS_PER_VIDEO * (i + 1) * (1 + i * .08)) }))
  const total = data[data.length - 1].views
  return (
    <div className="planner">
      <div className="controls">
        <label>Videos per month: <b>{videos}</b><input type="range" min="1" max="12" value={videos} onChange={e => setVideos(+e.target.value)} /></label>
        <label>Campaign length: <b>{months} months</b><input type="range" min="2" max="12" value={months} onChange={e => setMonths(+e.target.value)} /></label>
        <p className="big">{fmt(total)}</p><p className="muted">estimated cumulative views. This is a planning model, not a guarantee.</p>
        <a className="btn" href={`mailto:${LINKS.email}?subject=Campaign enquiry&body=I'd like ${videos} videos/month for ${months} months.`}>Discuss this plan <ArrowUpRight size={18} /></a>
      </div>
      <div className="chart"><ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC83D" stopOpacity={.8} /><stop offset="1" stopColor="#FFC83D" stopOpacity={0} /></linearGradient></defs>
          <XAxis dataKey="m" stroke="#8aa0c4" /><YAxis stroke="#8aa0c4" tickFormatter={fmt} width={48} />
          <Tooltip formatter={v => [fmt(v), 'Views']} contentStyle={{ background: '#0F1D36', border: '1px solid #26406b', borderRadius: 8 }} />
          <Area type="monotone" dataKey="views" stroke="#FFC83D" strokeWidth={3} fill="url(#g)" animationDuration={1200} /></AreaChart>
      </ResponsiveContainer></div>
    </div>)
}

export default function App() {
  const { scrollYProgress } = useScroll(), bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const [sent, setSent] = useState(false)
  const submit = e => { e.preventDefault(); const f = new FormData(e.target); window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent('Project enquiry from ' + f.get('name'))}&body=${encodeURIComponent(f.get('msg') + '\n\n' + f.get('email'))}`; setSent(true) }
  return (<>
    <motion.div className="progress" style={{ scaleX: bar }} />
    <header className="nav"><b>Susam Pudasaini</b><nav>{['services', 'results', 'work', 'contact'].map(s => <a key={s} href={'#' + s}>{s}</a>)}</nav></header>

    <section className="hero">
      <motion.div initial="h" animate="s" transition={{ staggerChildren: .12 }}>
        <motion.p variants={{ h: { opacity: 0 }, s: { opacity: 1 } }} className="pill"><Play size={14} /> Creator · Founder · Developer, Kathmandu</motion.p>
        <motion.h1 variants={{ h: { opacity: 0, y: 40 }, s: { opacity: 1, y: 0 } }}>I help brands get seen by millions.</motion.h1>
        <motion.p variants={{ h: { opacity: 0 }, s: { opacity: 1 } }} className="lead">Seven years of building audiences on YouTube and social platforms, now applied to client campaigns, e-commerce and web products.</motion.p>
        <motion.div variants={{ h: { opacity: 0 }, s: { opacity: 1 } }} className="row"><a className="btn" href="#contact">Start a campaign <ArrowUpRight size={18} /></a><a className="ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a></motion.div>
      </motion.div>
      <div className="stats">{stats.map((s, i) => <motion.div key={i} className="stat" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .5 + i * .12 }}><b><Counter to={s.v} suffix={s.s} /></b><span>{s.l}</span></motion.div>)}</div>
    </section>

    <section id="services"><Reveal><h2>What I can do for your brand</h2></Reveal>
      <div className="grid">{services.map(([ic, t, d], i) => { const I = Icons[ic]; return <motion.article key={t} className="card" whileHover={{ y: -6 }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}><I size={28} /><h3>{t}</h3><p>{d}</p></motion.article> })}</div></section>

    <section id="results"><Reveal><h2>Plan your reach</h2><p className="muted w">Adjust the sliders to see how a content campaign can compound. Set your real average views in <code>src/data.js</code>.</p></Reveal><Reveal delay={.1}><Planner /></Reveal>
      <Reveal><div className="skills"><div><h3>Skill profile</h3><p className="muted">Where I spend my time, from content to code.</p></div>
        <ResponsiveContainer width="100%" height={280}><RadarChart data={skills}><PolarGrid stroke="#26406b" /><PolarAngleAxis dataKey="k" stroke="#c5d3ee" /><Radar dataKey="v" stroke="#FFC83D" fill="#FFC83D" fillOpacity={.35} animationDuration={1200} /></RadarChart></ResponsiveContainer></div></Reveal></section>

    <section id="work"><Reveal><h2>Experience</h2></Reveal>
      <div className="timeline">{jobs.map(([t, d, x]) => <Reveal key={t}><div className="job"><Briefcase size={18} /><div><h3>{t}</h3><small>{d}</small><p>{x}</p></div></div></Reveal>)}</div>
      <Reveal><h2 className="sub">Selected projects</h2></Reveal>
      <div className="grid">{projects.map(([t, s, d]) => <motion.article key={t} className="card" whileHover={{ y: -6 }}><h3>{t}</h3><small>{s}</small><p>{d}</p></motion.article>)}</div>
      <Reveal><p className="muted"><GraduationCap size={16} /> BSc (Hons) Computing, Islington College / London Metropolitan University · AWS Academy certified (Cloud, Machine Learning, Data Engineering)</p></Reveal></section>

    <section id="contact" className="contact"><Reveal><h2>Tell me about your product</h2></Reveal>
      <form onSubmit={submit}><input name="name" placeholder="Your name" required /><input name="email" type="email" placeholder="Your email" required /><textarea name="msg" rows="4" placeholder="What are you launching and who is it for?" required /><button className="btn" type="submit"><Send size={16} /> {sent ? 'Opening your email app' : 'Send enquiry'}</button></form>
      <p className="muted"><a href={'mailto:' + LINKS.email}><Mail size={15} /> {LINKS.email}</a></p></section>
    <footer>© {new Date().getFullYear()} Susam Pudasaini · susampudasaini.com.np</footer>
  </>)
}
