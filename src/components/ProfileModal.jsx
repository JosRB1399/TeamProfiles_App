import React from "react";
import "./ProfileModal.css";

const ProfileModal = ({ profile, onClose }) => {
  if (!profile) return null; // no renderizar si no hay perfil seleccionado

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()} // evita cerrar al hacer clic dentro
      >
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <div className="modal-body">
          <img src={profile.image} alt={profile.name} className="modal-avatar" />

          <div className="modal-info">
            <h2>{profile.name}</h2>
            <h4>{profile.role}</h4>
            <p className="location">{profile.location}</p>
            <hr />
            <h3>Bio</h3>
            <p className="bio">{profile.bio}</p>

            <div className="social-icons">
              <a href={profile.twitter} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href={profile.facebook} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
