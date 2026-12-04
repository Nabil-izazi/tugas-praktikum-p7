import '../styles/About.css'

const bio = [
  'Saya mahasiswa dan pengembang web yang berfokus pada front-end serta perancangan antarmuka (UI/UX). Bagi saya, antarmuka yang baik memadukan hierarki visual yang jelas, kontras warna yang nyaman, dan performa render yang ringan.',
  'Alur kerja saya dimulai dari wireframe dan sistem komponen di Figma, lalu diimplementasikan ke HTML semantik, CSS, dan JavaScript. Di sisi server, saya terbiasa dengan PHP, Laravel, dan MySQL agar data dan pengalaman pengguna tetap selaras.',
]

const quote =
  'Desain antarmuka yang solid tidak bergantung pada hiasan berlebih, melainkan pada proporsi ruang, keterbacaan, dan kejelasan setiap interaksi.'

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Vue.js',
  'Tailwind CSS',
  'PHP',
  'Laravel',
  'MySQL',
  'Figma',
  'Git',
]

function About() {
  return (
    <section className="sheet-section" aria-labelledby="about-title">
      <div className="sheet-rail">
        <span className="sheet-rail__index">01</span>
        <span className="sheet-rail__label" id="about-title">Tentang</span>
      </div>

      <div className="about-body">
        {bio.map((paragraph, index) => (
          <p key={index} className="about-text">
            {paragraph}
          </p>
        ))}

        <blockquote className="about-quote">“{quote}”</blockquote>

        <h2 className="about-subhead">
          Keahlian <span>({skills.length})</span>
        </h2>
        <ul className="skills-list">
          {skills.map((skill, index) => (
            <li key={skill} className="skill-item">
              <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
