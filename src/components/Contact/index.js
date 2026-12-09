import React from "react";
import styled from "styled-components";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { Bio } from "../../data/constants";
import { Snackbar } from "@mui/material";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  @media (max-width: 960px) {
    padding: 0px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1350px;
  padding: 0px 0px 80px 0px;
  gap: 12px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

const Title = styled.div`
  font-size: 42px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  max-width: 600px;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 16px;
  }
`;

const ContactForm = styled.form`
  width: 95%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.card};
  padding: 32px;
  border-radius: 16px;
  box-shadow: rgba(23, 92, 230, 0.15) 0px 4px 24px;
  margin-top: 28px;
  gap: 12px;
`;

const ContactTitle = styled.div`
  font-size: 24px;
  margin-bottom: 6px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const ContactInput = styled.input`
  flex: 1;
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.text_secondary};
  outline: none;
  font-size: 18px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 12px 16px;
  &:focus {
    border: 1px solid ${({ theme }) => theme.primary};
  }
`;

const ContactInputMessage = styled.textarea`
  flex: 1;
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.text_secondary};
  outline: none;
  font-size: 18px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 12px 16px;
  &:focus {
    border: 1px solid ${({ theme }) => theme.primary};
  }
`;

const ContactButton = styled.input`
  width: 100%;
  text-decoration: none;
  text-align: center;
  background: hsla(271, 100%, 50%, 1);
  background: linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );
  background: -moz-linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );
  background: -webkit-linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );
  padding: 13px 16px;
  margin-top: 2px;
  border-radius: 12px;
  border: none;
  color: ${({ theme }) => theme.text_primary};
  font-size: 18px;
  font-weight: 600;
`;

const Contact = () => {
  const [toast, setToast] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const form = useRef();

  // If EmailJS is configured (see README), the message lands straight in the
  // owner's inbox. Otherwise fall back to the visitor's own email app.
  const SERVICE = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const TEMPLATE = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  const openMailClient = () => {
    const data = new FormData(form.current);
    const name = data.get("from_name");
    const email = data.get("from_email");
    const subject = data.get("subject") || `Portfolio enquiry from ${name}`;
    const body = `${data.get("message")}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${Bio.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setToast("Opening your email app…");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (SERVICE && TEMPLATE && PUBLIC_KEY) {
      setSending(true);
      try {
        await emailjs.sendForm(SERVICE, TEMPLATE, form.current, PUBLIC_KEY);
        setToast("Message sent! I'll get back to you soon.");
        form.current.reset();
      } catch (err) {
        setToast(`Couldn't send. Please email me at ${Bio.email}`);
      } finally {
        setSending(false);
      }
    } else {
      openMailClient();
      form.current.reset();
    }
  };

  return (
    <Container id="contact">
      <Wrapper>
        <Title>Contact</Title>
        <Desc>
          Feel free to reach out to me for any questions or opportunities! You
          can also email me directly at{" "}
          <a href={`mailto:${Bio.email}`} style={{ color: "inherit" }}>
            {Bio.email}
          </a>
          .
        </Desc>
        <ContactForm ref={form} onSubmit={handleSubmit}>
          <ContactTitle>Email Me 🚀</ContactTitle>
          <ContactInput
            type="email"
            placeholder="Your Email"
            aria-label="Your email"
            name="from_email"
            required
          />
          <ContactInput
            placeholder="Your Name"
            aria-label="Your name"
            name="from_name"
            required
          />
          <ContactInput
            placeholder="Subject"
            aria-label="Subject"
            name="subject"
          />
          <ContactInputMessage
            placeholder="Message"
            aria-label="Message"
            rows="4"
            name="message"
            required
          />
          <ContactButton type="submit" value={sending ? "Sending…" : "Send"} disabled={sending} />
        </ContactForm>
        <Snackbar
          open={Boolean(toast)}
          autoHideDuration={6000}
          onClose={() => setToast("")}
          message={toast}
        />
      </Wrapper>
    </Container>
  );
};

export default Contact;
