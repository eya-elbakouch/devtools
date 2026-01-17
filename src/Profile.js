import React from "react";

function Profile({ person }) {
  return (
    <div style={{ border: "1px solid gray", margin: "20px auto", padding: "20px", width: "300px" }}>
      <img src={person.imgSrc} alt="profil" style={{ width: "100px", borderRadius: "50%" }} />
      <h2>{person.fullName}</h2>
      <p>{person.bio || "Bio indisponible"}</p>
      <p><strong>Profession:</strong> {person.profession}</p>
    </div>
  );
}

export default Profile;
