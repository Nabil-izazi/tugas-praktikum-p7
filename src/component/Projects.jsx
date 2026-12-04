import '../styles/Projects.css'

const projects = [
  {
    id: 'forcetech',
    category: 'Full-Stack Web',
    title: 'ForceTech SQDigital',
    description:
      'Sistem Informasi Manajemen SDM (HRIS) berbasis web untuk pengelolaan data karyawan, struktur divisi, dan alur administrasi tim. Dikembangkan kolaboratif dengan arsitektur MVC.',
    tags: ['Laravel 12', 'MySQL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Nabil-izazi/ForceTech_SQDigital',
    status: 'ongoing',
    featured: true,
  },
  {
    id: 'farmasi',
    category: 'Public Health Portal',
    title: 'UPTD Instalasi Farmasi Banjarmasin',
    description:
      'Portal informasi instansi farmasi daerah untuk penyajian profil layanan, alur distribusi obat, dan keterbukaan informasi publik dengan navigasi yang jelas.',
    tags: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    repoUrl: 'https://github.com/Nabil-izazi/UPTD-Instalasi-Farmasi-Banjarmasin',
    status: 'done',
    featured: true,
  },
  {
    id: 'hackathon',
    category: 'Hackathon Prototype',
    title: 'Warung Makan Bejo Joss',
    description:
      'Prototipe web profil usaha kuliner lokal yang dibangun dalam waktu terbatas saat hackathon — katalog menu digital dan informasi lokasi dengan tata letak mobile-first.',
    tags: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    repoUrl: 'https://github.com/Nabil-izazi/hackaton',
    status: 'prototype',
    featured: false,
  },
]

function Projects() {
  return (
    <section className="sheet-section" aria-labelledby="projects-title">
      <div className="sheet-rail">
        <span className="sheet-rail__index">02</span>
        <span className="sheet-rail__label" id="projects-title">Karya</span>
        <span className="sheet-rail__note">{projects.length} proyek</span>
      </div>

      <ol className="project-list">
        {projects.map((project, index) => (
          <li key={project.id} className="project-item">
            <div className="project-head">
              <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="project-category">{project.category}</span>
              {project.featured && <span className="project-featured">* Pilihan</span>}
            </div>

            <h3 className="project-title">
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                {project.title}
                <span className="project-arrow" aria-hidden="true">↗</span>
              </a>
            </h3>

            <p className="project-desc">{project.description}</p>

            <div className="project-foot">
              <ul className="project-tags" aria-label="Teknologi">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span
                className={
                  project.status === 'done'
                    ? 'project-status is-done'
                    : project.status === 'ongoing'
                      ? 'project-status is-ongoing'
                      : 'project-status'
                }
              >
                {project.status === 'done'
                  ? 'Selesai'
                  : project.status === 'ongoing'
                    ? 'Ongoing'
                    : 'Prototipe'}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Projects
