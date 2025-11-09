import React, { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import ProfileModal from "./components/ProfileModal";
import "./styles.css";

// 📸 Importar las imágenes locales
import RosaBL_FD from "./assets/RosaBL_FD.png";
import FabianRL_BD from "./assets/FabianRL_BD.png";
import AderianaBT_UI from "./assets/AderianaBT_UI.png";

function App() {
  const [selectedProfile, setSelectedProfile] = useState(null);

  // 👇 Reemplazamos los placeholders por las imágenes reales
  const profiles = [
    {
      name: "Rosa Bravo Levano",
      role: "Frontend Developer",
      location: "Lima, Perú",
      bio: "Apasionada del diseño y desarrollo web moderno con React y CSS.",
      image: RosaBL_FD,
      twitter: "#",
      linkedin: "#",
      facebook: "#",
    },
    {
      name: "Fabian Rubio Lopez",
      role: "Backend Developer",
      location: "Arequipa, Perú",
      bio: "Especialista en Node.js y bases de datos, enfocado en arquitectura limpia.",
      image: FabianRL_BD,
      twitter: "#",
      linkedin: "#",
      facebook: "#",
    },
    {
      name: "Aderiana Bardales Tantaches",
      role: "UI/UX Designer",
      location: "Trujillo, Perú",
      bio: "Diseñadora enfocada en mejorar la experiencia del usuario con interfaces atractivas.",
      image: AderianaBT_UI,
      twitter: "#",
      linkedin: "#",
      facebook: "#",
    },
  ];

  return (
    <div className="app-container">
      <h1 className="title-badge">Team Profiles</h1>

      <div className="cards-container">
        {profiles.map((profile, index) => (
          <ProfileCard
            key={index}
            profile={profile}
            onClick={() => setSelectedProfile(profile)} // 📌 importante
          />
        ))}
      </div>

      {/* Modal de detalle */}
      <ProfileModal
        profile={selectedProfile}
        onClose={() => setSelectedProfile(null)}
      />
    </div>
  );
}

export default App;
