function Profile({ name, role, description, image }) {
  return (
    <section className="profile" id="home">
      <div className="profile-content">
        <p className="welcome">WELCOME TO MY PROFILE</p>

        <h1>
          Hi, I'm <span>{name}</span>
        </h1>

        <h2>{role}</h2>

        <p className="description">{description}</p>

        <button>Contact Me</button>
      </div>

      <div className="profile-image">
        {image ? (
          <img src={image} alt={name} className="profile-image" />
        ) : (
          <div className="avatar">B</div>
        )}
      </div>
    </section>
  );
}

export default Profile;