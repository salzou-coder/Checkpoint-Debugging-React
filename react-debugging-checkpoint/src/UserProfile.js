// USERPROFILE.JS - Composant pour afficher le profil utilisateur

import React from "react";

const UserProfile = ({ name, age, email }) => {
  return (
    <div className="user-profile">
      <p>
        <strong>Nom:</strong> {name}
      </p>
      <p>
        <strong>Âge:</strong> {age} ans
      </p>
      <p>
        <strong>Email:</strong> {email || "Non fourni"}
      </p>
    </div>
  );
};

export default UserProfile;
