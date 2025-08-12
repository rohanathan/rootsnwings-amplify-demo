"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./homepage.css"; // CSS file we’ll create

// Change this to your API Gateway base URL
const API_BASE = "https://keg5501013.execute-api.us-east-1.amazonaws.com/dev"
export default function Homepage() {
  const [featuredMentors, setFeaturedMentors] = useState([]);
  const [workshops, setWorkshops] = useState([]);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await axios.get(`${API_BASE}/mentors?featured=true`);
        setFeaturedMentors(res.data.mentors || []);
      } catch (err) {
        console.error("Error fetching mentors", err);
      }
    };

    const fetchWorkshops = async () => {
      try {
        const res = await axios.get(`${API_BASE}/classes?featured=true`);
        setWorkshops(res.data.classes || []);
      } catch (err) {
        console.error("Error fetching workshops", err);
      }
    };

    fetchMentors();
    fetchWorkshops();
  }, []);

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Find the Right Mentor for Your Journey</h1>
          <p className="hero-subtitle">
            Explore skills and knowledge from experienced mentors
          </p>
        </div>
        <div className="hero-img">🎓</div>
      </section>

      {/* Featured Mentors */}
      <section className="section">
        <h2 className="section-title">Featured Mentors</h2>
        <div className="card-grid">
          {featuredMentors.map((m) => (
            <div className="card" key={m.uid}>
              {m.photoURL ? (
                <img src={m.photoURL} alt={m.displayName} className="card-img" />
              ) : (
                <div className="avatar">{m.displayName?.charAt(0)}</div>
              )}
              <h3 className="card-title">{m.displayName}</h3>
              <p className="card-headline">{m.headline}</p>
              <p className="card-rating">
                ★ {m.avgRating || m.stats?.avgRating || "N/A"}
              </p>
              <p className="card-location">{m.city || "Online"}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Workshops */}
      <section className="section alt-bg">
        <h2 className="section-title">Workshops You Can Join</h2>
        <div className="card-grid">
          {workshops.map((w) => (
            <div className="card" key={w.classId}>
              <div className="workshop-icon">📚</div>
              <h3 className="card-title">{w.title}</h3>
              <p className="card-sub">Mentor: {w.mentorName}</p>
              <p className="card-sub">Format: {w.format}</p>
              <p className="card-price">
                {w.perSessionRate ? `£${w.perSessionRate}` : "Free"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Roots & Wings – A Learning Platform</p>
      </footer>
    </div>
  );
}
