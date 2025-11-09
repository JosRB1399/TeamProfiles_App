import React, { useState } from "react";
import "./styles.css";
import ProfileDetail from "./ProfileDetail";

const profiles = [
  {
    id: 1,
    name: "Rosa Bravo Levano",
    role: "Frontend Developer",
    location: "Lima, Perú",
    bio: "Apasionada por el desarrollo web y el diseño visual moderno.",
    image: "/images/rosa.jpg",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    twitter: "https://twitter.com/",
  },
  {
    id: 2,
    name: "Fabián Rubio López",
    role: "Backend Developer",
    location: "Arequipa, Perú",
    bio: "Desarrollador backend con experiencia en Node.js y APIs escalables.",
    image: "/images/fabian.jpg",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    twitter: "https://twitter.com/",
  },
  {
    id: 3,
    name: "Aderiana Bardales Tantaches",
    role: "UI/UX Designer",
    location: "Trujillo, Perú",
    bio: "Diseñadora de interfaces centradas en la experiencia del usuario.",
    image: "/images/aderiana.jpg",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    twitter: "https://twitter.com/",
  },
];

export default function TeamList() {
  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <div className="app-container">
      <h1>Team Profiles</h1>

      {!selectedProfile ? (
        <div className="cards-container">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="profile-card"
              onClick={() => setSelectedProfile(profile)}
            >
              <img src={profile.image} alt={profile.name} />
              <h3>{profile.name}</h3>
              <p>{profile.role}</p>
            </div>
          ))}
        </div>
      ) : (
        <ProfileDetail
          profile={selectedProfile}
          onBack={() => setSelectedProfile(null)}
        />
      )}
    </div>
  );
}
