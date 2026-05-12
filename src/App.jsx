const commissionedProjects = [
  {
    id: 'uhd-posters',
    title: 'UHDPosters',
    description: 'Client project for downloading posters and viewing movie info.',
    liveLink: 'https://pyster.netlify.app',
    link: undefined,
  },
  {
    id: '4khdassist',
    title: '4khdassist',
    description: 'Admin panel with a local queue system for internal use.',
    link: undefined,
  },
  {
    id: 'gdexplorer',
    title: 'gdexplorer',
    description: 'Upload files to Shared Drives using service accounts.',
    link: 'https://github.com/vo1x/GDExplorer',
  },
  {
    id: 'dramadrip-gc-rss',
    title: 'dramadrip-gc-rss',
    description: 'Telegram bot that builds an RSS feed from a channel.',
    link: undefined,
  },
];

const personalProjects = [
  {
    id: 'www',
    title: 'www',
    description: 'Current portfolio site (this one).',
    link: 'https://github.com/vo1x/www',
  },
  {
    id: 'tmdb-sdk',
    title: 'tmdb',
    description: 'Unofficial TMDb API v3 wrapper.',
    link: 'https://github.com/vo1x/tmdb',
  },
  {
    id: 'gitsnip',
    title: 'gitsnip',
    description: 'Download any GitHub file, folder, or repo without git.',
    link: 'https://github.com/vo1x/gitsnip',
  },
  {
    id: 'gh-delete',
    title: 'gh-delete',
    description: 'Bulk repository deletion CLI.',
    link: 'https://github.com/vo1x/github-delete',
  },
  {
    id: 'portdog',
    title: 'portdog',
    description: 'Ports & processes helper.',
    link: 'https://github.com/vo1x/portdog',
  },
  {
    id: 'shawty',
    title: 'shawty',
    description: 'Website screenshot utility.',
    link: 'https://github.com/vo1x/shawty',
  },
  {
    id: 'dokusho',
    title: 'dokusho',
    description: 'Manga reader with AniList tracking (archived).',
    link: 'https://github.com/vo1x/dokusho',
  },
  {
    id: 'tsuika',
    title: 'tsuika',
    description: 'Windows archive batch installer.',
    link: 'https://github.com/vo1x/tsuika',
  },
];

function App() {
  return (
    <div className="page">
      <header className="hero" id="home">
        <div className="hero-title-row">
          <h1 className="title">Aayush Kandel</h1>
        </div>
        <p className="subhead">
          Open-source oriented developer from Nepal. I build simple, dependable tools. Client work
          and OSS in equal measure. Open to internships, full-time roles, freelance, and short-term
          contracts.
        </p>
        <div className="hero-links">
          <span className="resume-link resume-link--disabled">Resume (PDF)</span>
          <span className="hero-separator" aria-hidden="true" />
          <a className="text-link" href="mailto:aayush@aayushkandel.com">
            aayush@aayushkandel.com
          </a>
          <a className="text-link" href="https://github.com/vo1x" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            className="text-link"
            href="https://www.linkedin.com/in/aayush-kandel/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section className="section" id="projects">
        <div className="section-head">
          <h2 className="section-title">Commissioned Projects</h2>
          <p className="section-subtitle">Freelance client work in tooling and internal apps.</p>
        </div>
        <ul className="project-list">
          {commissionedProjects.map((project) => (
            <li className="project-item" key={project.id}>
              <div className="project-row">
                <div className="project-main">
                  {project.liveLink ? (
                    <a
                      className="project-title-link"
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h3 className="project-title">{project.title}</h3>
                    </a>
                  ) : project.link ? (
                    <a
                      className="project-title-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h3 className="project-title">{project.title}</h3>
                    </a>
                  ) : (
                    <div className="project-title-row">
                      <h3 className="project-title">{project.title}</h3>
                      <span className="project-private">(private)</span>
                    </div>
                  )}
                  <p className="project-description">{project.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="personal">
        <div className="section-head">
          <h2 className="section-title">
            Personal projects
          </h2>
          <p className="section-subtitle">works on my machine, therefore shipped (¬‿¬)</p>
        </div>
        <ul className="project-list">
          {personalProjects.map((project) => (
            <li className="project-item" key={project.id}>
              <div className="project-row">
                <div className="project-main">
                  {project.link ? (
                    <a
                      className="project-title-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h3 className="project-title">{project.title}</h3>
                    </a>
                  ) : (
                    <div className="project-title-row">
                      <h3 className="project-title">{project.title}</h3>
                      <span className="project-private">(private)</span>
                    </div>
                  )}
                  <p className="project-description">{project.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="projects-more">
          <a
            className="projects-more-link"
            href="https://github.com/vo1x"
            target="_blank"
            rel="noreferrer"
          >
            And many more on github.com/vo1x
          </a>
        </p>
      </section>

      <footer className="footer">
        <div className="footer-line" />
        <div className="footer-row">
          <p className="footer-text">
            built using react, hosted on vercel (a s3 wrapper)
          </p>
          <a
            className="footer-link"
            href="https://github.com/vo1x/www"
            target="_blank"
            rel="noreferrer"
          >
            source code
            <svg className="footer-link-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
