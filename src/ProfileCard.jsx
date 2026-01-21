import React from "react";

function rankColor(rank) {
  switch (rank) {
    case "Bronze": return "#b87333";
    case "Silver": return "#c0c0c0";
    case "Gold": return "#ffd700";
    case "Platinum": return "#9ad8db";
    case "Diamond": return "#6ee7f5";
    case "Heroic": return "#e3b0ff";
    case "Grandmaster": return "#ff9f1c";
    case "Ace": return "#ff6b6b";
    case "Legend": return "#ffd166";
    default: return "#ddd";
  }
}

export default function ProfileCard({ profile }) {
  const { nickname, uid, level, rank, clan, avatarUrl, wins } = profile || {};
  const avatarFallback = "https://api.dicebear.com/6.x/bottts/svg?seed=" + encodeURIComponent(nickname || "avatar");

  return (
    <div className="card">
      <div className="card-header" style={{ background: `linear-gradient(90deg, ${rankColor(rank)}, #222)` }}>
        <img className="avatar" src={avatarUrl || avatarFallback} alt="avatar" />
        <div className="head-info">
          <h2>{nickname || "YourName"}</h2>
          <div className="uid">UID: {uid || "—"}</div>
        </div>
        <div className="badge">{rank || "Bronze"}</div>
      </div>

      <div className="card-body">
        <div className="row"><strong>Level:</strong> {level ?? 1}</div>
        <div className="row"><strong>Clan:</strong> {clan || "No clan"}</div>
        <div className="row"><strong>Wins:</strong> {wins ?? 0}</div>
      </div>
    </div>
  );
}