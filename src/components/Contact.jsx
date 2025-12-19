import React, { useState, useEffect, useRef } from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
  FaPaperPlane,
  FaShieldAlt,
  FaClock,
  FaChevronRight,
  FaCheck,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");

  /* ✅ NEW: Social active state */
  const [activeSocial, setActiveSocial] = useState("");

  const formRef = useRef(null);

  /* Auto hide popup */
  useEffect(() => {
    if (showPopup) {
      const timer = setTimeout(() => setShowPopup(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showPopup]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([k, v]) =>
        formDataToSend.append(k, v)
      );
      formDataToSend.append("_captcha", "false");
      formDataToSend.append(
        "_subject",
        "New Contact Form Submission - TriMindsTech"
      );

      const response = await fetch(
        "https://formsubmit.co/triminds.tech@gmail.com",
        {
          method: "POST",
          body: formDataToSend,
          headers: { Accept: "application/json" },
        }
      );

      if (!response.ok) throw new Error();

      setPopupMessage(
        "✅ Message sent successfully! We'll contact you within 24 hours."
      );
      setPopupType("success");
      setShowPopup(true);
      setIsSent(true);
      setFormData({ name: "", email: "", project: "", message: "" });
    } catch {
      setPopupMessage("❌ Something went wrong. Please try again.");
      setPopupType("error");
      setShowPopup(true);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setIsSent(false), 3000);
    }
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Popup */}
      {showPopup && (
        <div className={`popup ${popupType}`}>{popupMessage}</div>
      )}

      {/* ================= CONTACT ================= */}
      <section className="contact-section" id="contact">
        <div className="contact-layout">
          {/* LEFT */}
          <div className="contact-left">
            <h2>Let's Talk Business</h2>
            <p className="contact-subtext">
              Share your project idea. Our experts respond within 24 hours.
            </p>

            <div className="contact-info-block">
              <div className="info-item">
                <FaEnvelope /> <span>triminds.tech@gmail.com</span>
              </div>
              <div className="info-item">
                <FaPhoneAlt /> <span>+91 7010611587</span>
              </div>
              <div className="info-item">
                <FaMapMarkerAlt /> <span>Triplicane, Chennai</span>
              </div>
              <div className="info-item">
                <FaClock /> <span>Mon – Fri : 9AM – 6PM</span>
              </div>
            </div>

            {/* ✅ FIXED SOCIAL ICONS */}
            <div className="contact-socials">
              <a
                href="https://wa.me/917010611587"
                target="_blank"
                rel="noreferrer"
                className={`whatsapp ${
                  activeSocial === "whatsapp" ? "active" : ""
                }`}
                onClick={() => setActiveSocial("whatsapp")}
              >
                <FaWhatsapp />
              </a>

              <a
                href="https://www.instagram.com/tri_minds_tech/"
                target="_blank"
                rel="noreferrer"
                className={`instagram ${
                  activeSocial === "instagram" ? "active" : ""
                }`}
                onClick={() => setActiveSocial("instagram")}
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="contact-form-panel">
            <h3>Send us a message</h3>

            <form ref={formRef} onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="project"
                placeholder="Project inquiry"
                value={formData.project}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Tell us about your project..."
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              />

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Sending..."
                ) : isSent ? (
                  <>
                    <FaCheck /> Sent
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </button>

              <p className="form-note">
                <FaShieldAlt /> Your data is secure
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src="assets/animations/TriMindsTech-logo.PNG"
              alt="TriMindsTech"
              className="footer-logo"
            />
            <p className="footer-tagline">
              Where Intelligence Meets Innovation
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            {quickLinks.map((l, i) => (
              <a key={i} href={l.href}>
                <FaChevronRight /> {l.label}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <h4>What We Do</h4>
            <a>Web Development</a>
            <a>App Architecture</a>
            <a>AI Automation</a>
            <a>Predictive Intelligence</a>
            <a>Data Engineering</a>
            <a>Cloud Deployment</a>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a>FAQ</a>
            <a>Policy</a>
            <a>Business</a>
            <a>Support 24/7</a>
          </div>
        </div>

        <div className="footer-bottom">
          © 2025 TriMindsTech. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Contact;
