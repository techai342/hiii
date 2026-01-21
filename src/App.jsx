import React, { useEffect, useState } from "react";
import ProfileForm from "./ProfileForm";
import ProfileCard from "./ProfileCard";

const STORAGE_KEY = "ff_profile_v1";

export default function App() {
  const [profile, setProfile] = useState({
    nickname: "",
    uid: "",
    level: 1,
    rank: "Bronze",
    clan: "",
    avatarUrl: "",
    wins: 0
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const handleSave = (newProfile) => {
    setProfile(newProfile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
  };

  const handleClear = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile({
      nickname: "",
      uid: "",
      level: 1,
      rank: "Bronze",
      clan: "",
      avatarUrl: "",
      wins: 0
    });
  };

  return (
    <div className="app">
      <h1>Free Fire Profile Builder</h1>
      <div className="container">
        <ProfileForm profile={profile} onSave={handleSave} onClear={handleClear} />
        <ProfileCard profile={profile} />
      </div>
    </div>
  );
}