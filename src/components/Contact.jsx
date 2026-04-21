import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/mdaylbyj";

const contactInfo = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "ogunladezunday@gmail.com",
  },
  {
    icon: Phone,
    label: "PHONE",
    value: "+234 816 586 7044",
  },
  {
    icon: MapPin,
    label: "LOCATION",
    value: "Remote / Worldwide",
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

     if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field) =>
    `w-full bg-zinc-900 border rounded-xl px-4 py-3 text-white placeholder-zinc-600 text-sm outline-none transition-colors duration-200 ${
      errors[field]
        ? "border-red-500/70 focus:border-red-500"
        : "border-zinc-800 focus:border-purple-500/60"
    }`;

  return (
    <section
      id="contact"
      className="min-h-screen bg-zinc-950 flex items-center px-6 md:px-16 lg:px-24 py-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Heading */}
        <div className="mb-12">
          <div className="w-8 h-0.5 bg-yellow-500 mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Contact
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* ── Left Info ── */}
          <div className="md:w-72 flex-shrink-0 flex flex-col gap-6">
            <p className="text-zinc-400 text-base leading-relaxed">
              Have a security challenge or project in mind? I'm always open to
              discussing how we can make your systems more resilient.
            </p>
            <div className="flex flex-col gap-5">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon size={18} className="text-purple-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-zinc-600 text-xs font-semibold tracking-widest mb-0.5">
                      {label}
                    </p>
                    <p className="text-white font-medium text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Form ── */}
          <div className="flex-1 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 md:p-8 flex flex-col gap-4">

            {/* Success Message */}
            {status === "success" && (
              <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
                <CheckCircle size={18} className="text-green-400 flex-shrink-0" />
                <p className="text-green-400 text-sm font-medium">
                  Message sent! Sunday will get back to you soon.
                </p>
              </div>
            )}

            {/* Error Message */}
            {status === "error" && (
              <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                <AlertCircle size={18} className="text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm font-medium">
                  Something went wrong. Please try again.
                </p>
              </div>
            )}

            {/* Name + Email row */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex flex-col gap-1">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs pl-1">{errors.name}</p>
                )}
              </div>

              <div className="flex-1 flex flex-col gap-1">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className={inputClass("email")}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs pl-1">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1">
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                className={inputClass("subject")}
              />
              {errors.subject && (
                <p className="text-red-400 text-xs pl-1">{errors.subject}</p>
              )}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={6}
                placeholder="Tell me about your project..."
                className={`${inputClass("message")} resize-none`}
              />
              {errors.message && (
                <p className="text-red-400 text-xs pl-1">{errors.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={status === "loading"}
              className="flex items-center justify-center gap-2 w-full bg-purple-500 hover:bg-purple-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors duration-200"
            >
              {status === "loading" ? (
                <>
                  <Loader size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
