function About() {
  const bio =
    "Halo! Saya Faradina, mahasiswa Sistem Informasi di Universitas Ahmad Dahlan yang memiliki ketertarikan pada UI Design dan Graphic Design. Saya senang mengeksplorasi ide kreatif, membuat desain visual, serta mengembangkan pengalaman digital yang menarik. Saya terus belajar dan mengasah kemampuan untuk menciptakan karya yang bermanfaat dan bermakna.";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Figma",
    "UI Design",
    "Creative Design",
  ];

  return (
    <section className="section about">
      <p className="section-label">A LITTLE ABOUT ME</p>
      <h2>Who I Am</h2>

      <p className="bio">{bio}</p>

      <h3>My Skills</h3>

      <div className="skills-list">
        {skills.map((skill, index) => (
          <span className="skill-item" key={index}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default About;
