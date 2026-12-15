import { ArrowDown, ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, GraduationCap, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/profile";

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home">FM<span>.</span></a>
          <div className="nav-links">
            <a href="#about">Rreth meje</a><a href="#education">Arsimimi</a><a href="#skills">Aftësitë</a><a href="#projects">Projektet</a><a href="#contact">Kontakt</a>
          </div>
          <a className="nav-cta" href="#contact">Bashkëpunojmë <ArrowUpRight size={16}/></a>
        </nav>
      </header>

      <section id="home" className="hero container">
        <div className="hero-copy">
          <span className="eyebrow"><span className="pulse"/> PORTFOLIO PERSONALE & PROFESIONALE</span>
          <h1>Përshëndetje,<br/>jam <span>Florenta.</span></h1>
          <h2>Mësuese. Zhvilluese. Inovatore.</h2>
          <p className="lead">Bashkoj arsimin, teknologjinë dhe kreativitetin për të krijuar përvoja më të mira të të nxënit dhe zgjidhje digjitale me vlerë.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Shiko projektet <ArrowUpRight size={17}/></a><a className="button ghost" href="#about">Më shumë për mua</a></div>
          <div className="hero-meta"><span><MapPin size={15}/> {profile.city}</span><span><Sparkles size={15}/> Education × Technology</span></div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-glow"/>
          <div className="portrait-placeholder"><div className="initials">FM</div><span>FOTO PROFESIONALE</span><small>Vendose fotografinë tënde te public/images/profile.jpg</small></div>
          <div className="floating-card"><Code2 size={18}/><span><b>Full-Stack</b><small>Engineering</small></span></div>
          <div className="floating-card second"><BookOpen size={18}/><span><b>Education</b><small>Digital learning</small></span></div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={16}/> Zbulo më shumë</a>
      </section>

      <section id="about" className="section container">
        <div className="section-heading"><span className="eyebrow">01 / RRETH MEJE</span><h2>Dy fusha. Një vizion.</h2></div>
        <div className="about-grid">
          <p className="about-statement">Besoj se teknologjia ka fuqinë ta bëjë arsimin më <em>kreativ, gjithëpërfshirës dhe të qasshëm.</em></p>
          <div><p>{profile.summary}</p><div className="contact-mini"><span><MapPin size={16}/>{profile.city}</span><span><Mail size={16}/>{profile.email}</span><span><Phone size={16}/>{profile.phone}</span></div></div>
        </div>
      </section>

      <section id="education" className="section soft-section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">02 / RRUGËTIMI</span><h2>Arsimimi & përvoja</h2></div>
          <div className="grid two">
            <div className="card"><div className="card-icon"><GraduationCap/></div><h3>Arsimimi</h3><div className="timeline">{profile.education.map((item) => <div className="timeline-item" key={item.title}><b>{item.title}</b><p>{item.detail}</p></div>)}</div></div>
            <div className="card"><div className="card-icon"><BriefcaseBusiness/></div><h3>{profile.experience.role}</h3><p className="muted">{profile.experience.organization} · {profile.experience.period}</p><ul className="clean-list">{profile.experience.details.map((d) => <li key={d}>{d}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section container">
        <div className="section-heading"><span className="eyebrow">03 / KOMPETENCAT</span><h2>Teknologji & aftësi</h2><p className="muted">Teknologjitë dhe mjetet e përfshira në profilin tim teknik.</p></div>
        <div className="skills-grid">{profile.skills.map((group) => <article className="skill-card" key={group.group}><h3>{group.group}</h3><div className="tags">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
        <div className="language-line"><b>Gjuhët:</b> {profile.languages.join(" · ")}</div>
      </section>

      <section id="projects" className="section soft-section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">04 / PUNËT E MIA</span><h2>Projekte të përzgjedhura</h2><p className="muted">Një përmbledhje e projekteve dhe fushave ku jam angazhuar.</p></div>
          <div className="project-grid">{profile.projects.map((project, index) => <article className="project-card" key={project.name}><div className="project-number">0{index + 1}</div><span className="eyebrow">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><span className="project-link">Projekt në portfolio <ArrowUpRight size={16}/></span></article>)}</div>
        </div>
      </section>

      <section className="section container">
        <div className="learning-banner"><div><span className="eyebrow">05 / TEKNOLOGJIA NË ARSIM</span><h2>Të nxënit bëhet më i fuqishëm kur ndërtohet me kuptim.</h2><p>Portfolio do të pasurohet me video-mësime, prezantime, kuize dhe materiale digjitale të krijuara për nxënësit.</p></div><BookOpen size={72} strokeWidth={1}/></div>
      </section>

      <section id="contact" className="section soft-section">
        <div className="container contact-grid">
          <div><span className="eyebrow">06 / KONTAKT</span><h2>Le të krijojmë diçka me vlerë.</h2><p className="lead">Për bashkëpunime, projekte edukative ose zhvillim digjital, mund të më kontaktoni.</p><a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={17}/></a></div>
          <div className="card"><ContactForm/></div>
        </div>
      </section>
      <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home">FM<span>.</span></a><span>© {new Date().getFullYear()} Florenta Mulaku. Të gjitha të drejtat e rezervuara.</span><a href="#home">Kthehu lart ↑</a></div></footer>
    </main>
  );
}
