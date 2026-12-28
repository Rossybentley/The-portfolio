import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { m, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ExternalLink, Send, Check } from "./Icons";
import "../styles/contact.css";

const SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_l1g15hh";

const TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_3los4no";

const PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "BF9jO2Qd8_YhRjXSi";

type FormStatus = "idle" | "sending" | "success" | "error";

function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formRef.current || status === "sending") return;

    setStatus("sending");

    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        PUBLIC_KEY
      );

      setStatus("success");
      formRef.current.reset();

      window.setTimeout(() => {
        setStatus("idle");
      }, 5000);
    } catch (error) {
      console.error("Email send failed:", error);

      setStatus("error");

      window.setTimeout(() => {
        setStatus("idle");
      }, 5000);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        {/* Topline */}
        <div className="contact-topline">
          <span className="section-label">LET'S CONNECT</span>
          <span>HAVE A PROJECT IN MIND?</span>
        </div>

        <div className="contact-layout">
          {/* Left Content */}
          <m.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="contact-title">
              Have an idea?
              <br />
              Let's make it
              <br />
              <span>happen.</span>
            </h2>

            <p className="contact-description">
              Whether you're looking to build a business website,
              launch an e-commerce platform or bring a digital
              product to life, I'd love to hear about it.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <span>LOCATION</span>
                <p>Lagos, Nigeria</p>
              </div>

              <div className="contact-detail">
                <span>AVAILABILITY</span>
                <p>
                  <i className="availability-dot" />
                  Open to select projects
                </p>
              </div>

              <div className="contact-detail">
                <span>RESPONSE TIME</span>
                <p>Usually within 24 hours</p>
              </div>

              <div className="contact-detail">
              <span>EMAIL ADDRESS</span>

              <a
                href="mailto:hello@egejuruemeka.cv"
                className="contact-email"
              >
                hello@egejuruemeka.cv
                <ExternalLink size={15} />
              </a>
              </div>
            </div>
          </m.div>

          {/* Contact Form */}
          <m.div
            className="contact-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="contact-card-heading">
              <span>01 / PROJECT ENQUIRY</span>

              <span aria-hidden="true">
                <ExternalLink size={18} />
              </span>
            </div>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <m.div
                  key="success"
                  className="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="success-icon">
                    <Check size={28} />
                  </div>

                  <h3>Message received.</h3>

                  <p>
                    Thank you for reaching out.
                    I'll review your enquiry and get back to you soon.
                  </p>
                </m.div>
              ) : (
                <m.form
                  key="form"
                  ref={formRef}
                  className="contact-form"
                  onSubmit={sendEmail}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-group">
                    <label htmlFor="name">YOUR NAME</label>

                    <input
                      type="text"
                      id="name"
                      name="user_name"
                      placeholder="Your name"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">EMAIL ADDRESS</label>

                    <input
                      type="email"
                      id="email"
                      name="user_email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="project_type">WHAT DO YOU NEED?</label>

                    <select
                      id="project_type"
                      name="project_type"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Select project type
                      </option>

                      <option value="Business Website">
                        Business Website
                      </option>

                      <option value="E-commerce Website">
                        E-commerce Website
                      </option>

                      <option value="Web Application">
                        Web Application
                      </option>

                      <option value="Website Redesign">
                        Website Redesign
                      </option>

                      <option value="Other">Something else</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">
                      TELL ME ABOUT YOUR PROJECT
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your idea, goals and what you have in mind..."
                      rows={5}
                      required
                    />
                  </div>

                  {status === "error" && (
                    <p className="form-error" role="alert">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={status === "sending"}
                  >
                    <span>
                      {status === "sending"
                        ? "Sending enquiry..."
                        : "Send project enquiry"}
                    </span>

                    {status !== "sending" && <Send size={17} />}
                  </button>

                  <p className="form-note">
                    Your information will only be used to respond
                    to your enquiry.
                  </p>
                </m.form>
              )}
            </AnimatePresence>
          </m.div>
        </div>

        {/* Bottom Statement */}
        <div className="contact-bottom">
          <span>GOOD IDEAS START WITH A CONVERSATION.</span>

          <span className="contact-bottom-line" />

          <span>LET'S BUILD SOMETHING MEANINGFUL.</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;