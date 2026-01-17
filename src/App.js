import React, { useState } from "react";
import Profile from "./Profile";
import Header from "./Header";

function App() {
  // État pour afficher ou cacher le profil
  const [showProfile, setShowProfile] = useState(false);

  // État de la personne avec toutes les infos
  const [person] = useState({
  fullName: "Jane Doe",
  bio: "Développeuse passionnée",
  profession: "Développeuse React",
  imgSrc: "https://img.freepik.com/vecteurs-libre/cercle-bleu-utilisateur-blanc_78370-4707.jpg?semt=ais_hybrid&w=740&q=80",
});


  // Toggle de l'affichage du profil
  const toggleProfile = () => {
    setShowProfile(!showProfile);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Header title="Application Debug React" />
      <button onClick={toggleProfile}>
        {showProfile ? "Masquer Profil" : "Afficher Profil"}
      </button>
      {showProfile && <Profile person={person} />}
    </div>
  );
}

export default App;
