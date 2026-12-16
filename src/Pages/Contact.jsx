
import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";
import "./Contact.css";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      <section className="inner-banner">
        <h1>Contact Us</h1>
        <p>Home / Contact</p>
      </section>

      <section className="container contact-content">

        <div className="text-center">
          <span className="section-tag">GET IN TOUCH</span>
          <h2>We Would Love To Hear From You</h2>
          <p>Have a question or want to book a table? Contact us.</p>
        </div>

        <div className="row g-4 mt-4">

          <div className="col-lg-4">

            <div className="contact-info">
              <FaMapMarkerAlt />
              <h4>Our Location</h4>
              <p>Karachi, Pakistan</p>
            </div>

            <div className="contact-info">
              <FaPhone />
              <h4>Phone Number</h4>
              <p>+92 300 1234567</p>
            </div>

            <div className="contact-info">
              <FaEnvelope />
              <h4>Email Address</h4>
              <p>info@foodhouse.com</p>
            </div>

          </div>

          <div className="col-lg-8">

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="row g-3">

                <div className="col-md-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({...form, name: e.target.value})
                    }
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="form-control"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({...form, email: e.target.value})
                    }
                  />
                </div>

                <div className="col-12">
                  <input
                    type="text"
                    placeholder="Subject"
                    className="form-control"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({...form, subject: e.target.value})
                    }
                  />
                </div>

                <div className="col-12">
                  <textarea
                    rows="6"
                    placeholder="Your Message"
                    className="form-control"
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({...form, message: e.target.value})
                    }
                  ></textarea>
                </div>

                <div className="col-12">
                  <button type="submit" className="main-btn">
                    SEND MESSAGE
                  </button>
                </div>

              </div>

            </form>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Contact;
