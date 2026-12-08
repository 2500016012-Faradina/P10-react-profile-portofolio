function Header() {
  const nama = "Faradina Rahmania";
  const tagline = "UI & Graphic Designer | Information Systems Student";
  const status = "Mahasiswa Universitas Ahmad Dahlan";
  const isAvailable = true;

  return (
    <header className="header">
      <nav className="navbar">
        <h2>FR.</h2>
        <span>PERSONAL PORTFOLIO</span>
      </nav>

      <div className="hero">
        <img
            src="/foto-profil.jpeg"
            alt="Foto profil Faradina"
            className="avatar"
        />

        <p className="status">{status}</p>
        <h1>{nama}</h1>
        <h3>{tagline}</h3>

        <p className="hero-description">
          Creating Ideas, Designing Experiences.
        </p>

        {isAvailable ? (
          <span className="availability">
            ● Currently Learning & Growing
          </span>
        ) : (
          <span className="availability">
            Currently Unavailable
          </span>
        )}
      </div>
    </header>
  );
}

export default Header;
