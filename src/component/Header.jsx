import { useState } from 'react'
import avatar from '../assets/avatar.jpg'
import '../styles/Header.css'

const profile = {
  name: 'Muhammad Nabil Izazi',
  initials: 'NI',
  tagline: 'Front-End Developer | UI Designer',
  summary:
    'Merancang sistem antarmuka web yang terstruktur, cepat, dan mudah dipelihara — menerjemahkan keputusan desain dari Figma menjadi kode front-end yang presisi.',
  location: 'Yogyakarta',
  coordinates: '7.7956° S, 110.3695° E',
  github: 'Nabil-izazi',
  isAvailable: true,
}

function Header() {
  const [photoFailed, setPhotoFailed] = useState(false)
  const year = new Date().getFullYear()

  return (
    <header className="profile-header">
      <div className="header-meta">
        <span>Profil // {profile.location}</span>
        <span className="header-status">
          <span
            className={profile.isAvailable ? 'status-dot is-on' : 'status-dot'}
            aria-hidden="true"
          />
          {profile.isAvailable ? 'Terbuka untuk proyek UI/Frontend' : 'Sedang fokus kuliah'}
        </span>
      </div>

      <div className="header-grid">
        <div className="header-identity">
          <p className="header-tagline">{profile.tagline}</p>
          <h1 className="header-name">{profile.name}</h1>
          <p className="header-summary">{profile.summary}</p>
          <a
            className="header-link"
            href={`https://github.com/${profile.github}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/{profile.github}
          </a>
        </div>

        <figure className="portrait">
          <div className="portrait-frame">
            {photoFailed ? (
              <span className="portrait-fallback" aria-label={`Inisial ${profile.name}`}>
                {profile.initials}
              </span>
            ) : (
              <img
                src={avatar}
                alt={`Foto ${profile.name}`}
                onError={() => setPhotoFailed(true)}
              />
            )}
          </div>
          <figcaption>
            Fig. 01 — {year}
            <br />
            {profile.coordinates}
          </figcaption>
        </figure>
      </div>
    </header>
  )
}

export default Header
