import './App.css'

const projects = [
  {
    title: 'Rat King Origin',
    description: 'A fork of Rat King Adventure (which was a fork of Rat King PD 2 which was a fork of Shattered Pixel Dungeon which was a fork of Pixel Dungeon...) that adds a new unique subclass to Huntress and some small bug fixes and other changes.',
  },
  {
    title: 'Personal Website',
    description: "What you're looking at right now!" 
  },
  {
    title: 'Card Game',
    description: 'Still working on this... stay tuned!'
  }
]

function App() {
  return (
    <>
      <section id="center">
        <div>
          <h1>About Me</h1>
          <p>Software Engineering student at University of Auckland</p>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>

      <section id="projects">
        <h1>Projects</h1>
        <p>Here's some stuff I have been working on</p>
        <ul className="project-list">
          {projects.map((project) => (
            <li className="project-card" key={project.title}>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
