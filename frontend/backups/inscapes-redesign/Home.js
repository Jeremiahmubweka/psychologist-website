import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="home-container"
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "40px 20px",
        display: "flex",
        flexWrap: "wrap",
        gap: "40px",
        alignItems: "flex-start"
      }}
    >
      {/* LEFT SIDE - TEXT */}
      <div style={{ flex: "1 1 600px" }}>
        <h1>Brief History about Your Therapist</h1>

        <p>
          Hi, my name is <strong>Winnie Orodi</strong>, a therapist from Nairobi, Kenya.
          I've been passionate about understanding the human mind since I was 17,
          and even after completing my bachelor's degree in psychology at USIU,
          I was still left with a hunger to learn more about why we are the way we are.
          This led me to pursue a postgraduate degree in Clinical Psychology.
          More importantly, I wanted to understand myself.
          The road of self-discovery to self-actualization has been long,
          challenging, but incredibly beautiful.
        </p>

        <h3>Early Life</h3>

        <p>
          When I was in high school, I was convinced that I would become a
          pediatrician. It wasn’t until year 12 that I realized that math,
          chemistry, and biology were not my calling.
          I had initially selected four classes for my A-levels, including
          psychology, but dropped it to focus on subjects aligned with medicine.
          However, the classes I attended before dropping the subject fascinated me.
          I couldn't stop thinking about everything I had learned.
        </p>

        <p>
          My curiosity about thoughts, emotions, and behavior eventually led me
          to pursue psychology. From then on, I knew I wanted to work with
          children, families, and individuals affected by childhood trauma.
        </p>

        <h3>Career History</h3>

        <p>
          Over the past few years, I’ve had the privilege of working with an NGO
          dedicated to supporting Kenyan youth. My role focused on strengthening
          the capacity of clinical caregivers to provide effective mental health care.
          Addressing the mental health needs of Kenya’s youth is crucial, as
          depression and anxiety remain among the most common challenges.
        </p>

        <p>
          I initially worked on program delivery, overseeing a four-week mental
          health intervention in Kenyan public high schools.
          This intervention significantly reduced symptoms of depression and
          anxiety while improving overall well-being.
          Later, I led training for over 100 clinical supervisors and
          1,000 lay mental health providers. Today the program has reached
          more than 100,000 students.
        </p>

        <h3>Winnie Orodi Therapy</h3>

        <p>
          Starting my private practice has been a full-circle moment.
          I have helped clients heal childhood trauma, reduce anxiety
          and depression, cope with grief, and resolve family and
          relationship conflicts.
        </p>

        <p>
          My approach is holistic, client-centered, and family-systems based.
          I use evidence-based approaches including:
        </p>

        <ul>
          <li>Solution Focused Therapy</li>
          <li>Narrative Therapy</li>
          <li>Experiential Therapy</li>
          <li>Cognitive Behavioral Therapy (CBT)</li>
        </ul>

        <p>
          Combining multiple therapeutic approaches allows us to achieve
          meaningful and lasting transformation.
        </p>

        <p style={{ fontWeight: "bold", marginTop: "20px" }}>
          Begin your journey toward emotional resilience and mental clarity today.
        </p>

        {/* ACTION BUTTONS */}
        <div style={{ marginTop: "25px", display: "flex", gap: "15px" }}>
          <Link to="/book">
            <button className="btn btn-primary">
              Book Appointment
            </button>
          </Link>

          <Link to="/services">
            <button className="btn btn-secondary">
              View Services
            </button>
          </Link>
        </div>
      </div>

      {/* RIGHT SIDE - IMAGE */}
      <div
        style={{
          flex: "1 1 350px",
          textAlign: "center"
        }}
      >
        <img
          src="/doctor.jpg.jpeg"
          alt="Winnie Orodi Therapist"
          style={{
            width: "100%",
            maxWidth: "420px",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
          }}
        />
      </div>
    </div>
  );
}

export default Home;