import React from "react";
import "./styles.css";

export default function ProfileDetail({ profile, onBack }) {
  return (
    <div className="profile-detail">
      <button className="back-btn" onClick={onBack}>
        ← Volver
      </button>

      <div className="detail-card">
        <div className="left-section">
          <img src={profile.image} alt={profile.name} />
          <div className="social-icons">
            <a href={profile.twitter}><i className="fab fa-twitter"></i></a>
            <a href={profile.linkedin}><i className="fab fa-linkedin"></i></a>
            <a href={profile.facebook}><i className="fab fa-facebook"></i></a>
          </div>
        </div>

        <div className="right-section">
          <h2>{profile.name}</h2>
          <h4>{profile.role}</h4>
          <p className="location">{profile.location}</p>
          <hr />
          <p><strong>Bio</strong></p>
          <p className="bio">{profile.bio}</p>
        </div>
      </div>
    </div>
  );
}
