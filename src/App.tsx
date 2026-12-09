import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'

const linkedin = 'https://www.linkedin.com/in/sayed-ghani-kamrani-512851199/'
const nav = [['home', 'Home'], ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['insights', 'Insights'], ['contact', 'Contact']] as const
const expertise = [
  ['Monitoring & Evaluation', 'Making evidence useful through thoughtful measurement, evaluation, and learning.'],
  ['Sustainable Development', 'Looking at livelihoods, climate resilience, and rural development as connected challenges.'],
  ['Program Management', 'Bringing strategy, coordination, and adaptive decision-making together.'],
]
const projects = [
  { id: 'agriculture', title: 'Growing resilient livelihoods', category: 'Sustainability', theme: 'Sustainable agriculture & value chains', image: 'terraces', alt: 'Green agricultural terraces and a winding path', text: 'An illustrative case study exploring how stronger links between producers and markets could support more resilient rural livelihoods.', question: 'Which barriers matter most to producers, and how would a program know whether those barriers are changing?' },
  { id: 'evidence', title: 'From data to better decisions', category: 'Evidence', theme: 'Monitoring, evaluation & learning', image: 'fieldwork', alt: 'Field workers looking across a planted valley', text: 'An illustrative case study about building a learning process around the decisions a program team actually needs to make.', question: 'What evidence would be credible enough, and timely enough, to alter the next program decision?' },
  { id: 'climate', title: 'Adapting from the ground up', category: 'Sustainability', theme: 'Climate adaptation & community development', image: 'seedling', alt: 'Hands holding a young seedling and soil', text: 'An illustrative case study on placing local priorities and knowledge at the center of climate adaptation planning.', question: 'How could community members define what successful adaptation looks like and help track it over time?' },
]
const insights = [
  { id: 'useful-evidence', title: 'The case for useful evidence', theme: 'Monitoring & Evaluation', image: 'fieldwork', alt: 'A team looking out across farmland', intro: 'The value of an evaluation depends in part on what people can do with its findings.', body: 'Start with the decision, not the dashboard. If the team needs to decide where to focus its next field visit, ask what evidence would change that choice. Agree on who will act on it, and by when. A shorter list of well-timed questions can be more useful than another round of reporting.' },
  { id: 'rural-resilience', title: 'What rural resilience looks like in practice', theme: 'Sustainable Development', image: 'village', alt: 'A rural landscape and mountain ridges at dusk', intro: 'Resilience can look different even in neighboring communities.', body: 'A conversation about resilience might begin with a calendar: when is water scarce, when is work available, and when are households most exposed to shocks? The answers can reveal why a measure that works well in one place may not translate to another.' },
  { id: 'learning-teams', title: 'Making space for teams to learn', theme: 'Leadership', image: 'seedling', alt: 'A young plant held in two hands', intro: 'Learning is easier when teams have permission to examine what did not go as planned.', body: 'A regular review can begin with one concrete observation, followed by what the team thinks it means and what it still needs to find out. Record the decision that comes out of the discussion, then revisit it. Over time, this makes it easier to see which assumptions held up.' },
]

function Icon({ name = 'arrow', size = 18 }: { name?: string; size?: number }) {
  const paths: Record<string, string> = {
    arrow: 'M4 12h15m-6-6 6 6-6 6', ne: 'M6 18 18 6M6 6h12v12', down: 'M12 4v15m-6-6 6 6 6-6',
    menu: 'M3 8h18M3 16h18', close: 'm5 5 14 14M19 5 5 19', plus: 'M5 12h14M12 5v14', minus: 'M5 12h14',
    target: 'M12 2v4m0 12v4M2 12h4m12 0h4M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z',
    leaf: 'M4 20C6 10 11 4 21 3c0 10-5 17-14 14m-3 3 11-11', layers: 'm12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Mark() {
  return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35"><path d="M12 1.5 14.5 9.5 22.5 12l-8 2.5L12 22.5l-2.5-8-8-2.5 8-2.5L12 1.5ZM5 5l4.5 4.5m5 0L19 5m-4.5 9.5L19 19m-9.5-4.5L5 19" /></svg>
}

function Photo({ image, alt, className = '', eager = false }: { image: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={`photo ${className}`}>{failed ? <div className="photo-fallback"><Mark /><span>{alt} · Image unavailable</span></div> : <img
  src={`${import.meta.env.BASE_URL}images/${image}.webp`}
  alt={alt}
  loading={eager ? 'eager' : 'lazy'}
  onError={() => setFailed(true)}
 />}</div>
}

function magnetic(event: MouseEvent<HTMLAnchorElement>) {
  if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${(event.clientX - rect.left - rect.width / 2) * .09}px`)
  event.currentTarget.style.setProperty('--my', `${(event.clientY - rect.top - rect.height / 2) * .13}px`)
}

function Action({ href, children, kind = 'primary', icon = 'ne', external = false }: { href: string; children: ReactNode; kind?: string; icon?: string; external?: boolean }) {
  return <a className={`action action-${kind}`} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} onMouseMove={magnetic} onMouseLeave={e => { e.currentTarget.style.removeProperty('--mx'); e.currentTarget.style.removeProperty('--my') }}>{children}<Icon name={icon} /></a>
}

function Label({ children, number }: { children: ReactNode; number?: string }) {
  return <div className="eyebrow"><span className="signal" />{number && <span>{number} /</span>}{children}</div>
}

function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(window.scrollY > 40)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <header className={`topbar ${page === 'home' && !scrolled && !open ? 'topbar-clear' : ''}`} onKeyDown={e => { if (e.key === 'Escape' && open) { setOpen(false); menu.current?.focus() } }}>
    <div className="shell nav-inner">
      <a className="brand" href="#home" aria-label="Sayed Ghani Kamrani, home"><span className="brand-mark"><Mark /></span><span>Sayed Ghani<br />Kamrani</span></a>
      <nav id="primary-nav" aria-label="Main navigation" className={open ? 'nav-links nav-open' : 'nav-links'}>{nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={id === page ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      <a href="#contact" className="nav-cta">Let’s Connect <Icon name="ne" size={15} /></a>
      <button ref={menu} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={24} /></button>
    </div>
  </header>
}

function Closing() {
  return <section className="closing"><div className="shell closing-inner"><div><Label>Open to collaboration</Label><h2>Let’s make evidence<br />matter.</h2></div><Action href="#contact">Get in Touch</Action><div className="closing-mark" aria-hidden="true"><Mark /></div></div></section>
}

function Footer() {
  return <footer className="footer"><div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
    <a className="brand" href="#home"><span className="brand-mark"><Mark /></span><span>Sayed Ghani Kamrani</span></a>
    <span>© {new Date().getFullYear()} Sayed Ghani Kamrani</span>
    <a className="inline-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="ne" size={15} /></a>
  </div></footer>
}

function WorkCard({ item, section }: { item: (typeof projects)[number] | (typeof insights)[number]; section: string }) {
  return <a className="work-card" href={`#${section}/${item.id}`}>
    <Photo image={item.image} alt={item.alt} className="card-photo" />
    <div className="card-info"><div><p className="card-meta">{item.theme}</p><h3>{item.title}</h3><p>{section === 'insights' ? 'Unpublished draft · Date pending' : 'Illustrative case study'}</p></div><span className="circle-arrow"><Icon name="ne" /></span></div>
  </a>
}

function Home() {
  const hero = useRef<HTMLElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const update = () => hero.current?.style.setProperty('--drift', `${Math.min(window.scrollY, 800) * .15}px`)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <>
    <section className="hero" ref={hero}>
      <Photo image="valley" alt="Illustrative mountain landscape with a patchwork of green fields" className="hero-photo" eager />
      <div className="hero-shade" />
      <div className="shell hero-inner">
        <div className="hero-content">
          <Label>International Development Portfolio</Label>
          <h1>Turning Evidence<br className="hero-break" /> Into <em>Impact.</em></h1>
          <p className="hero-description">Driving sustainable development through evidence,<br className="hidden sm:block" /> strategic insight, and collaborative action.</p>
          <div className="hero-actions"><Action href="#about">Explore My Journey</Action><Action href="#contact" kind="outline">Get in Touch</Action></div>
        </div>
        <div className="hero-bottom">
          <div className="hero-identity"><span className="identity-rule" /><div><strong>Sayed Ghani Kamrani</strong><span>Senior Monitoring &amp; Evaluation Advisor</span></div></div>
          <a className="scroll-link" href="#introduction" aria-label="Scroll to explore the introduction"><span>Scroll to Explore</span><span className="scroll-icon"><Icon name="down" size={17} /></span></a>
        </div>
      </div>
    </section>
    <section id="introduction" className="section intro-section">
      <div className="shell intro-grid"><div><Label number="01">The Introduction</Label><div className="intro-mark"><Mark /></div></div><div><h2>Better evidence.<br /><em>More meaningful change.</em></h2><p className="prose mt-7">I’m Sayed Ghani Kamrani, an international development professional focused on monitoring and evaluation, sustainable development, and program management. I’m interested in how evidence can help teams make better decisions for the people their programs serve.</p><div className="mt-5"><Action href="#about" kind="text">More About Me</Action></div></div></div>
    </section>
    <section className="section sage-section"><div className="shell"><Label number="02">Areas of Expertise</Label><h2 className="section-heading">Where I focus.</h2><Expertise /></div></section>
    <section className="section"><div className="shell split"><Photo image="fieldwork" alt="Illustrative scene of a team in the field" className="feature-photo" /><div><Label number="03">Career &amp; Experience</Label><h2 className="section-heading">Connecting strategy to practice.</h2><p className="prose">My portfolio brings together the disciplines of program delivery, learning, and sustainable development.</p><div className="mt-5"><Action href="#experience" kind="text">Explore Experience</Action></div></div></div></section>
    <section className="section project-section"><div className="shell"><div className="section-top"><div><Label number="04">Projects &amp; Impact</Label><h2 className="section-heading">Development in focus.</h2></div><Action href="#projects" kind="text">View All Projects</Action></div><div className="cards-grid">{projects.slice(0, 2).map(item => <WorkCard item={item} key={item.id} section="projects" />)}</div></div></section>
    <Closing />
  </>
}

function Expertise() {
  return <div className="expertise-grid">{expertise.map(([title, text], i) => <div className="expertise-item" key={title}><span className="expertise-icon"><Icon name={['target', 'leaf', 'layers'][i]} size={24} /></span><h3>{title}</h3><p>{text}</p></div>)}</div>
}

function PageHead({ number, label, title, text, image, alt }: { number: string; label: string; title: string; text: string; image?: string; alt?: string }) {
  return <section className={`page-head ${image ? 'page-head-photo' : ''}`}>{image && <Photo image={image} alt={alt ?? ''} className="page-background" eager />}<div className="shell page-head-inner"><Label number={number}>{label}</Label><h1>{title}</h1><p>{text}</p></div></section>
}

const aboutPhotos = [
  { image: 'linkedin-workshop', title: 'Workshop group', alt: 'A small group poses in front of handwritten workshop charts', frame: 'aspect-video' },
  { image: 'linkedin-conference', title: 'Conference gathering', alt: 'A large group poses in a conference hall in front of a blue stage', frame: 'aspect-[1263/577]' },
  { image: 'linkedin-street-display', title: 'Street display', alt: 'A person stands beside a colorful display with green signs on a city street', frame: 'aspect-[3/4]' },
  { image: 'linkedin-orchard', title: 'In the orchard', alt: 'Three people talk among rows of trees with pink blossoms', frame: 'aspect-[3/4]' },
]

function AboutGallery() {
  function renderPhoto({ image, title, alt, frame }: (typeof aboutPhotos)[number]) {
    return <a key={image} className="work-card" href={`${import.meta.env.BASE_URL}images/${image}.webp`} target="_blank" rel="noreferrer" aria-label={`${title}, open full image in a new tab`}>
      <Photo image={image} alt={alt} className={`card-photo ${frame}`} />
      <div className="card-info"><h3>{title}</h3><span className="circle-arrow"><Icon name="ne" /></span></div>
    </a>
  }
  return <section className="section project-section" aria-labelledby="about-gallery-title"><div className="shell">
    <div className="section-top">
      <div><Label>Photo Journal</Label><h2 id="about-gallery-title" className="section-heading">From my LinkedIn.</h2></div>
      <Action href={linkedin} kind="text" external>Visit LinkedIn</Action>
    </div>
    <div className="grid gap-7 lg:grid-cols-[1fr_1fr] lg:gap-10">
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-1">{aboutPhotos.slice(0, 2).map(renderPhoto)}</div>
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 items-start gap-4 sm:gap-7">{aboutPhotos.slice(2).map(renderPhoto)}</div>
    </div>
  </div></section>
}

function About() {
  return <>
    <PageHead number="01" label="About" title="Understanding Complexity. Creating Meaningful Change." text="An evidence-led approach to international development." />
    <section className="section"><div className="shell split about-split">
      <Photo image="sayed-ghani-kamrani" alt="Portrait of Sayed Ghani Kamrani" className="aspect-square" />
      <div><Label>Biography</Label><h2 className="section-heading">Sayed Ghani Kamrani</h2><p className="role">Senior Monitoring &amp; Evaluation Advisor</p><p className="prose mt-5">My work sits at the intersection of evidence, program strategy, and sustainable development. What draws me to this work is the practical question of how teams can use what they learn to design better programs and adapt as conditions change.</p><p className="prose mt-4">Detailed career history and education will be added once verified and approved.</p><div className="mt-5"><Action href="#experience" kind="text">View Career Journey</Action></div></div>
    </div></section>
    <AboutGallery />
    <section className="section sage-section"><div className="shell intro-grid"><Label>Professional Philosophy</Label><div><h2>Start with better questions.</h2><p className="prose mt-5">Evidence is most useful when it answers a question someone needs to act on. That means listening first, making assumptions explicit, and staying open to changing course.</p><div className="values mt-7"><span>Curiosity</span><span>Integrity</span><span>Collaboration</span><span>Accountability</span></div></div></div></section>
    <section className="section"><div className="shell"><Label>Expertise</Label><h2 className="section-heading">How I approach the work.</h2><Expertise /><div className="education"><Label>Education</Label><p>Degree, institution, and dates pending verification.</p></div></div></section><Closing />
  </>
}

const stages = [
  ['Current or most recent role', 'Position, organization, dates, and location', 'Verified responsibilities and achievements will appear here.'],
  ['Previous appointments', 'Earlier roles, organizations, and locations', 'Verified dates, scope of work, and supporting sources will appear here.'],
  ['Education & professional development', 'Qualifications and training', 'Verified institutions, qualifications, and completion dates will appear here.'],
]

function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0)
  return <>
    <PageHead number="02" label="Experience" title="A Journey Across Development, Leadership & Impact." text="A career timeline for verified appointments and qualifications." image="village" alt="Illustrative rural mountain landscape" />
    <section className="section"><div className="shell timeline-layout"><aside><Label>Career Timeline</Label><h2 className="section-heading">Professional record.</h2><p className="prose">Profile details could not be independently verified. The entries here are placeholders, not claims of employment.</p><div className="mt-5"><Action href={linkedin} kind="text" external>View LinkedIn</Action></div></aside><ol className="timeline">{stages.map(([title, meta, description], i) => <li key={title}><span className="timeline-dot" /><button type="button" aria-controls={`stage-${i}`} aria-expanded={expanded === i} onClick={() => setExpanded(expanded === i ? null : i)}><span><span className="card-meta">Pending verification</span><span className="timeline-title">{title}</span></span><Icon name={expanded === i ? 'minus' : 'plus'} /></button><div id={`stage-${i}`} hidden={expanded !== i} className="timeline-panel"><strong>{meta}</strong><p>{description}</p></div></li>)}</ol></div></section><Closing />
  </>
}

function Projects() {
  const [filter, setFilter] = useState('All')
  return <>
    <PageHead number="03" label="Projects & Impact" title="Beyond Projects. Creating Lasting Impact." text="Illustrative case studies on rural livelihoods, learning, and climate resilience. These are themes, not a record of completed work." image="terraces" alt="Illustrative terraced green fields" />
    <section className="section"><div className="shell"><div className="section-top"><h2>Explore by theme.</h2><div className="filters" role="group" aria-label="Filter projects">{['All', 'Sustainability', 'Evidence'].map(option => <button type="button" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}</div></div><div className={`cards-grid ${filter === 'All' ? 'asymmetric' : ''}`}>{projects.filter(item => filter === 'All' || item.category === filter).map(item => <WorkCard item={item} key={item.id} section="projects" />)}</div></div></section><Closing />
  </>
}

function Insights() {
  const visuals = [
    { image: 'linkedin-career-growth', title: 'Career growth', alt: 'An illustration of a person carrying a briefcase and climbing red steps', note: 'Illustration shared on LinkedIn.', frame: 'aspect-[450/272]' },
    { image: 'linkedin-diploma-evaluation', title: 'Diploma evaluation', alt: 'A Dutch diploma evaluation document with reference details redacted', note: 'Document shared on LinkedIn, with reference details redacted.', frame: 'aspect-[800/1034] max-w-[330px] mx-auto' },
  ]
  return <>
    <PageHead number="04" label="Insights" title="Perspectives on Development, Evidence & Change." text="An editorial notebook on evaluation, sustainability, and leadership. The articles below are unpublished sample drafts." />
    <section className="section project-section"><div className="shell"><Label>The Notebook</Label><h2 className="section-heading">Draft reading room.</h2><div className="cards-grid asymmetric">{insights.map(item => <WorkCard item={item} key={item.id} section="insights" />)}</div></div></section>
    <section className="section" aria-labelledby="insights-visuals-title"><div className="shell">
      <div className="section-top">
        <div><Label>Visual Notes</Label><h2 id="insights-visuals-title" className="section-heading">From my LinkedIn.</h2></div>
        <Action href={linkedin} kind="text" external>Visit LinkedIn</Action>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-[1.4fr_1fr] md:gap-10">{visuals.map(({ image, title, alt, note, frame }) => <figure key={image}>
        <div className="bg-white"><Photo image={image} alt={alt} className={frame} /></div>
        <figcaption className="card-info"><div><h3>{title}</h3><p>{note}</p></div></figcaption>
      </figure>)}</div>
    </div></section>
    <Closing />
  </>
}

function Detail({ section, id }: { section: 'projects' | 'insights'; id: string }) {
  const entry = (section === 'projects' ? projects : insights).find(item => item.id === id)
  if (!entry) return section === 'projects' ? <Projects /> : <Insights />
  const caseStudy = 'question' in entry
  return <>
    <PageHead number={caseStudy ? '03' : '04'} label={entry.theme} title={entry.title} text={caseStudy ? 'Illustrative case study · Not a verified engagement' : 'Unpublished sample article · Date pending'} image={entry.image} alt={entry.alt} />
    <article className="section"><div className="shell article-body">
      <Action href={`#${section}`} kind="text" icon="arrow">Back to {section}</Action>
      <p className="article-lead">{caseStudy ? entry.text : entry.intro}</p>
      <h2>{caseStudy ? 'A question to explore' : 'From reflection to practice'}</h2>
      <p className="prose">{caseStudy ? entry.question : entry.body}</p>
      {caseStudy && <p className="editor-note">Verified partners, locations, activities, and outcomes are not yet available. Photography is illustrative.</p>}
    </div></article><Closing />
  </>
}

function Contact() {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState('')
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setDraft(`From: ${data.get('name')} <${data.get('email')}>\nTopic: ${data.get('topic')}\n\n${data.get('message')}`)
    setCopied('')
  }
  return <>
    <PageHead number="05" label="Contact" title="Let's Create Meaningful Impact Together." text="Get in touch about evaluation, program learning, or sustainable development collaborations." />
    <section className="section"><div className="shell contact-grid"><div><Label>Start a Conversation</Label><h2 className="section-heading">What are you working on?</h2><p className="prose">I welcome conversations about evaluation design, learning partnerships, and programs for sustainable rural development.</p><dl className="contact-channels"><div><dt>Email</dt><dd>Professional email pending confirmation</dd></div><div><dt>LinkedIn</dt><dd><Action href={linkedin} kind="text" external>Connect on LinkedIn</Action></dd></div></dl></div>
      <form className="contact-form" onSubmit={prepare}><h3>Prepare a message</h3><p>Your message stays in this page until you copy it. This form does not send or store submissions.</p>
        <div className="form-row"><label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label></div>
        <label>Topic<select name="topic" defaultValue="" required><option value="" disabled>Choose a topic</option><option>Evaluation & learning</option><option>Program collaboration</option><option>Sustainable development</option><option>Other inquiry</option></select></label>
        <label>Message<textarea name="message" rows={5} required placeholder="Tell me a little about your work." /></label>
        <button className="action action-dark" type="submit">Prepare Draft <Icon name="ne" /></button>
        {draft && <div className="draft"><label>Your message draft<textarea value={draft} rows={5} onChange={e => { setDraft(e.target.value); setCopied('') }} /></label><button className="action action-text" type="button" onClick={async () => { try { await navigator.clipboard.writeText(draft); setCopied('Draft copied. You can paste it into a LinkedIn message.') } catch { setCopied('Copy is unavailable. Select and copy the draft manually.') } }}>Copy Draft <Icon name="arrow" /></button><p role="status">{copied || 'Draft ready to copy.'}</p></div>}
      </form>
    </div></section>
    <section className="closing"><div className="shell closing-inner"><div><Label>A shared purpose</Label><h2>Good decisions begin with good evidence. Meaningful change begins with collaboration.</h2></div></div></section>
  </>
}

function route() {
  const [page, detail] = window.location.hash.slice(1).split('/')
  return { page: nav.some(([id]) => id === page) ? page : 'home', detail }
}

export default function App() {
  const [current, setCurrent] = useState(route)
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const update = () => {
      if (window.location.hash === '#introduction' || window.location.hash === '#main') return
      setCurrent(route())
      window.scrollTo({ top: 0, behavior: 'instant' })
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    document.title = `${nav.find(([id]) => id === current.page)?.[1] ?? 'Home'} · Sayed Ghani Kamrani`
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('photo-reveal'); observer.unobserve(entry.target) }
    }), { threshold: .16 })
    main.current?.querySelectorAll('.card-photo, .feature-photo').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [current])
  const { page, detail } = current
  return <><a className="skip" href="#main">Skip to content</a><Header key={page} page={page} /><main id="main" tabIndex={-1} ref={main}><div key={`${page}/${detail ?? ''}`} className="page">
    {page === 'home' ? <Home /> : page === 'about' ? <About /> : page === 'experience' ? <Experience /> : page === 'contact' ? <Contact /> : page === 'projects' ? detail ? <Detail section="projects" id={detail} /> : <Projects /> : detail ? <Detail section="insights" id={detail} /> : <Insights />}
  </div></main><Footer /></>
}
