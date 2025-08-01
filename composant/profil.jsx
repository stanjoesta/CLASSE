// src/components/Profile/Profile.jsx
import React, { Component } from 'react';
import './profil.css';

class Profile extends Component {
  constructor(props) {
    super(props);
    
    this.state = {
      person: {
        fullName: "mohamed Cissé",
        bio: "Développeur Full Stack Junior en React et Node.js.",
        imgSrc: "https://gomycodelearn.blob.core.windows.net/profiles/43d50fcb-99d3-42bc-85d8-117693246411-133916147814987772.jpeg",
        profession: "Développeur Full Stack",
        email: "mohamedcisse@gmail.com",
        phone: "+221 77 123 45 67",
        address: "Dakar, Sénégal",
        website: "https://mohamedcisse.com",
        linkedin: "https://www.linkedin.com/in/mohamedcisse",
        github: "https://github.com/mohamedcisse"
      },
      show: false,
      timeSinceMount: 0
    };

    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow() {
    this.setState(prevState => ({
      show: !prevState.show
    }));
  }

  render() {
    const { fullName, bio, imgSrc, profession } = this.state.person;
    const { show, timeSinceMount } = this.state;

    return (
      <div className="profile-container">
        <h2>Composant Profil</h2>
        
        <button onClick={this.toggleShow} className="profile-toggle-btn">
          {show ? 'Masquer le Profil' : 'Afficher le Profil'}
        </button>
        
        <p className="profile-timer">
          Temps écoulé: {timeSinceMount} secondes
        </p>
        
        {show && (
          <div className="profile-card">
            <img src={imgSrc} alt={fullName} className="profile-img" />
            <div className="profile-info">
              <h3>{fullName}</h3>
              <h4>{profession}</h4>
              <p>{bio}</p>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default Profile;