import React, { useState, useEffect } from "react";

const ranks = ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Heroic", "Grandmaster", "Ace", "Legend"];

export default function ProfileForm({ profile, onSave, onClear }) {
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const validate = () => {
    const e = {};
    if (!form.nickname || form.nickname.trim().length < 2) e.nickname = "Enter a nickname (min 2 chars).";
    if (!form.uid || !/^\d+$/.test(String(form.uid))) e.uid = "UID must be numeric.";
    if (form.level < 1) e.level = "Level must be >= 1.";
    if (form.wins < 0) e.wins = "Wins cannot be negative.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (k) => (ev) => {
    const value = ev.target.type === "number" ? Number(ev.target.value) : ev.target.value;
    setForm((s) => ({ ...s, [k]: value }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSave(form);
    alert("Profile saved locally (localStorage).");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Nickname
        <input value={form.nickname} onChange={handleChange("nickname")} placeholder="Your Free Fire name" />
        {errors.nickname && <div className="error">{errors.nickname}</div>}
      </label>

      <label>
        UID
        <input value={form.uid} onChange={handleChange("uid")} placeholder="123456789" />
        {errors.uid && <div className="error">{errors.uid}</div>}
      </label>

      <label>
        Level
        <input type="number" value={form.level} onChange={handleChange("level")} min="1" />
        {errors.level && <div className="error">{errors.level}</div>}
      </label>

      <label>
        Rank
        <select value={form.rank} onChange={handleChange("rank")}>
          {ranks.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>

      <label>
        Clan
        <input value={form.clan} onChange={handleChange("clan")} placeholder="Clan name (optional)" />
      </label>

      <label>
        Avatar URL
        <input value={form.avatarUrl} onChange={handleChange("avatarUrl")} placeholder="https://..." />
      </label>

      <label>
        Wins
        <input type="number" value={form.wins} onChange={handleChange("wins")} min="0" />
        {errors.wins && <div className="error">{errors.wins}</div>}
      </label>

      <div className="actions">
        <button type="submit" className="btn primary">Save Profile</button>
        <button type="button" className="btn" onClick={() => onSave(form)}>Preview</button>
        <button type="button" className="btn danger" onClick={onClear}>Clear</button>
      </div>
    </form>
  );
}