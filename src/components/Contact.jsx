import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import Section from "./Section.jsx";
import { profile, social } from "../data/portfolio.js";

const empty = { name: "", email: "", subject: "", message: "" };
export default function Contact() {
  const [f, setF] = useState(empty);
  const [err, setErr] = useState({});
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email))
      e.email = "Enter a valid email address.";
    if (!f.subject.trim()) e.subject = "Enter a subject.";
    if (f.message.trim().length < 10)
      e.message = "Write at least 10 characters.";
    return e;
  };
  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: f.name,
          reply_to: f.email,
          subject: f.subject,
          message: f.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("ok");
      setF(empty);
    } catch {
      setStatus("error");
    }
  };
  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-base">
        {label}
      </label>
      {k === "message" ? (
        <textarea
          id={k}
          rows={5}
          className="input text-base"
          value={f[k]}
          onChange={set(k)}
          aria-invalid={!!err[k]}
        />
      ) : (
        <input
          id={k}
          className="input text-base"
          value={f[k]}
          onChange={set(k)}
          aria-invalid={!!err[k]}
          {...props}
        />
      )}
      {err[k] && (
        <p className="mt-1 text-xs text-red-400" role="alert">
          {err[k]}
        </p>
      )}
    </div>
  );
  const links = [
    [Mail, profile.email, `mailto:${profile.email}`],
    [Github, "GitHub", social.github],
    [Linkedin, "LinkedIn", social.linkedin],
  ];
  return (
    <Section id="contact" title="Let's Build Something Together">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-base leading-7 text-muted sm:text-lg">
            I am open to Full Stack Developer, MERN Stack Developer, and
            AI-enabled development opportunities. Feel free to connect with me.
          </p>
          <ul className="mt-6 space-y-4 text-base sm:text-lg">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-accent" />
              {profile.location}
            </li>
            {links.map(([Icon, label, href]) => (
              <li key={label} className="flex items-center gap-3">
                <Icon size={18} className="shrink-0 text-accent" />
                {href ? (
                  <a
                    href={href}
                    className="hover:text-accent"
                    {...(href.startsWith("http") && {
                      target: "_blank",
                      rel: "noreferrer",
                    })}
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-muted">
                    {label} (add link in data file)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} noValidate className="glass space-y-4 p-6">
          {field("name", "Name")}
          {field("email", "Email", { type: "email" })}
          {field("subject", "Subject")}
          {field("message", "Message")}
          <button
            type="submit"
            className="btn-primary text-base"
            disabled={status === "sending"}
          >
            <Send size={15} />
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>
          <p
            aria-live="polite"
            className={`text-base ${status === "ok" ? "text-green-400" : "text-red-400"}`}
          >
            {status === "ok" && "Message sent. I will reply soon."}
            {status === "error" &&
              "Message failed to send. Check your EmailJS settings or email me directly."}
          </p>
        </form>
      </div>
    </Section>
  );
}

// ok i have one question if someone view my portfolio and then that person what to send messgae me so they use contact page and type a message and send ,and then how i know who is sending the message, they type his own emailid in email field explain clearly

// 12:13 pm

// Yes. The visitor types their own name, email address, subject, and message into your contact form, then clicks Send Message.

// Here’s what happens:

// Your form sends those details to EmailJS.

// EmailJS sends you an email at the To Email address you set in the template—your own inbox.

// The submitted name appears as {{from_name}}; the visitor’s email is {{reply_to}}.

// To make the visitor’s email easy to see in the message itself, include this in the template body:
// Name: {
//   {
//     from_name;
//   }
// }
// Email: {
//   {
//     reply_to;
//   }
// }
// Subject: {
//   {
//     subject;
//   }
// }

// Message: {
//   {
//     message;
//   }
// }
// You also set Reply To to {{reply_to}}, so you can reply to the visitor directly from your email app. EmailJS sends the message through your connected email service; the visitor’s address is included as their reply address, not used as the sending account.

// One note: the form collects what the visitor enters, but it does not verify that the email address truly belongs to them.