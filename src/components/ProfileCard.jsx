import React from "react";
import "../App.css"; // Import external CSS

const ProfileCard = () => {
  const profile = {
    name: "Ani",
    age: 25,
    location: "India"
  };

  const inlineStyle = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    width: "250px",
    textAlign: "center",
    boxShadow: "2px 2px 12px rgba(0,0,0,0.1)",
    margin: "20px auto",
    backgroundColor: "#f9f9f9"
  };

  return (
    <div className="profile-card" style={inlineStyle}>
      <h2>{profile.name}</h2>
      <p>Age: {profile.age}</p>
      <p>Location: {profile.location}</p>
    </div>
  );
};

export default ProfileCard;
