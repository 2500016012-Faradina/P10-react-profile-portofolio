function Projects() {
  const projects = [
    {
        id: 1,
        nama: "Blu.id",
        kategori: "UI Design",
        foto: "/blu.png",
        deskripsi: "Perancangan desain antarmuka aplikasi Blu.id dengan memperhatikan tampilan visual yang modern, sederhana, dan mudah digunakan."
    },
    {
        id: 2,
        nama: "PrettyBox",
        kategori: "UI Design",
        foto: "/prettybox.png",
        deskripsi: "Perancangan antarmuka aplikasi photo booth virtual dengan tampilan menarik dan pengalaman pengguna yang interaktif."
    },
    {
        id: 3,
        nama: "Meiiwa Sweets",
        kategori: "Web Development",
        foto: "/meiiwa.jpeg",
        deskripsi: "Website UMKM yang menampilkan berbagai produk dessert dengan desain menarik dan tampilan responsif."
    },
  ];

  return (
    <section className="section projects">
      <p className="section-label">MY WORK</p>
      <h2>Things I've Created</h2>
      <p className="project-intro">
        Some projects and creative works I have explored.
      </p>

      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <span className="project-number">
              0{project.id}
            </span>

            <img
                src={project.foto}
                alt={project.nama}
                className="project-image"
            />

            <h3>{project.nama}</h3>
            <span className="project-category">
              {project.kategori}
            </span>

            <p>{project.deskripsi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
