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
          <a className="resume-link" href="/resume.pdf">
            Resume (PDF)
          </a>
          <span className="hero-separator" aria-hidden="true" />
          <a className="text-link" href="mailto:hello@aayushkandel.com">
            hello@aayushkandel.com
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
          <h2 className="section-title">Projects (Commissioned)</h2>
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
    </div>
  );
}

export default App;
