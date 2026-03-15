import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const testimonials = [
    {
      name: "County Resident",
      role: "Community Safety",
      comment:
        "Christopher J. Pierce has always shown a real commitment to protecting our community and making families feel safer.",
    },
    {
      name: "Local Business Owner",
      role: "Public Leadership",
      comment:
        "He leads with professionalism, fairness, and a strong sense of responsibility to the people he serves.",
    },
    {
      name: "Community Member",
      role: "Community Engagement",
      comment:
        "He listens to people, takes concerns seriously, and understands what our county needs from its sheriff.",
    },
    {
      name: "Sheridan County Resident",
      role: "Public Safety",
      comment:
        "Christopher J. Pierce represents the kind of leadership that puts safety, accountability, and trust first.",
    },
    {
      name: "Stephanie Johnson",
      role: "Law Enforcement Experience",
      comment:
        "He has the experience, discipline, and dedication needed to lead and protect this community the right way.",
    },
    {
      name: "Deborah Agosto",
      role: "Neighborhood Protection",
      comment:
        "Knowing someone like Christopher J. Pierce is standing up for safer neighborhoods gives locals confidence.",
    },
    {
      name: "Kevin Hunter",
      role: "Leadership",
      comment:
        "He carries himself with integrity and has the kind of steady leadership this office requires.",
    },
    {
      name: "Commissioner",
      role: "Public Trust",
      comment:
        "People want a sheriff they can trust, and Christopher J. Pierce has shown he is committed to serving with honesty and respect.",
    },
    {
      name: "Resident",
      role: "Community Support",
      comment:
        "He cares about the people here and wants to build a safer and stronger future for everyone in the county.",
    },
  ];

  useEffect(() => {
    const counters = document.querySelectorAll(".counter");
    const duration = 1500;

    counters.forEach((counter) => {
      const target = Number(counter.getAttribute("data-target"));
      const startTime = performance.now();

      const update = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(target * progress);

        counter.textContent = String(value);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.textContent = String(target);
        }
      };

      requestAnimationFrame(update);
    });
  }, []);

  return (
    <div className="homepage-bg">
      <section className="campaign-hero">
        <div className="hero-panel">
          <p className="hero-kicker">Pierce for Sheriff</p>

          <h1>Christopher J. Pierce for Sheriff</h1>

          <h2 className="hero-slogan">
            Safety, Integrity, and Service for Sheridan County
          </h2>

          <p className="hero-subtext">
            Christopher J. Pierce is committed to protecting families,
            strengthening public trust, and serving Sheridan County with
            accountability, professionalism, and integrity.
          </p>

          <div className="stats">
            <div className="stat">
              <div className="stat-number">
                <span className="counter" data-target="100">
                  0
                </span>
                <span>%</span>
              </div>
              <div className="stat-label">Commitment to Public Service</div>
            </div>
          </div>

          <div className="campaign-buttons">
            <Link to="/about" className="why-button">
              Meet Christopher
            </Link>
            <Link to="/volunteer" className="why-button secondary-btn">
              Get Involved
            </Link>
          </div>
        </div>

        <div className="steps">
          <div className="step">
            <h3>Protect Our Community</h3>
            <p>
              A strong commitment to keeping neighborhoods, families, farms, and
              local businesses safe.
            </p>
          </div>

          <div className="step">
            <h3>Lead with Integrity</h3>
            <p>
              Honest leadership, accountability, and service that puts the
              public first.
            </p>
          </div>

          <div className="step">
            <h3>Build Public Trust</h3>
            <p>
              Stronger relationships between law enforcement and the community
              through transparency, communication, and respect.
            </p>
          </div>
        </div>
      </section>
      
      <section className="campaign-message-section">
        <div className="campaign-message">
          <h2>Meet Christopher J. Pierce</h2>

          <p>
            Christopher J. Pierce believes the sheriff’s office should stand for
            service, protection, and trust. His campaign is focused on public
            safety, strong leadership, and ensuring every resident of Sheridan
            County feels heard, respected, and protected.
          </p>

          <div className="campaign-photo-wrapper">
            <img
              src="/ChrisP.jpeg"
              alt="Christopher J. Pierce"
              className="campaign-photo"
            />
          </div>

          <div className="photo-caption">
            <strong>Christopher J. Pierce</strong>
            <span>Candidate for Sheridan County Sheriff</span>
          </div>
        </div>
      </section>

      <h2 className="reviews-marquee-title">What Residents Are Saying</h2>

      <section className="logo-strip" aria-label="Community testimonials">
        <div className="scrolling-container">
          <div className="scrolling-track">
            {[...testimonials, ...testimonials].map(
              ({ name, role, comment }, index) => (
                <div className="scrolling-item" key={`${name}-${index}`}>
                  <div className="review-card">
                    <div className="review-header">
                      <strong>{name}</strong> <em>({role})</em>
                    </div>
                    <div className="stars">★★★★★</div>
                    <p className="review-comment">"{comment}"</p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="campaign-cta-section">
        <div className="campaign-cta-panel">
          <h2>Join the Campaign</h2>
          <p>
            Support Christopher J. Pierce for Sheriff and help build a safer,
            stronger, and more united community.
          </p>

          <div className="campaign-buttons">
            <Link to="/volunteer" className="why-button">
              Volunteer
            </Link>
            <Link to="/contact" className="why-button secondary-btn">
              Contact the Campaign
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;