import React from "react";
import "./ProfileCard.css";

const ProfileCard = ({ profile, onClick }) => {
  return (
    <div className="profile-card" onClick={onClick}>
      <img src={profile.image} alt={profile.name} />
      <h3>{profile.name}</h3>
      <p>{profile.role}</p>

      <div className="social-icons">
        <a href={profile.facebook} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-facebook"></i>
        </a>
        <a href={profile.youtube} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-youtube"></i>
        </a>
        <a href={profile.instagram} target="_blank" rel="noopener noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
    </div>
  );
};

export default ProfileCard;
