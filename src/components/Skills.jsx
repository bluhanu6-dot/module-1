function Skills({ skills }) {
  return (
    <section className="skills" id="skills">
      <p className="section-label">MY SKILLS</p>

      <h2>Technologies I Use</h2>

      <div className="skill-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            <h3>{skill}</h3>
            <p>Building projects with {skill}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;