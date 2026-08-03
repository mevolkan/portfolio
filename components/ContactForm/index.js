import React, { useEffect, useRef, useState } from "react";

const inputClasses =
  "w-full mt-2 p-4 rounded-md shadow-lg border-2 hover:border-blue-400 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-black dark:text-white";

const buttonClasses =
  "text-sm tablet:text-base p-1 laptop:p-2 m-1 laptop:m-2 rounded-lg bg-black text-white hover:text-black dark:bg-white dark:text-black transition-all duration-300 ease-out first:ml-0 hover:scale-105 active:scale-100";

const ContactForm = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
    _t: Date.now(),
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const formRef = useRef(null);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      requestAnimationFrame(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    window.addEventListener("open-contact-form", onOpen);
    return () => window.removeEventListener("open-contact-form", onOpen);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return;

    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm({ ...form, name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setError(json.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  };

  if (!open) {
    return (
      <div className="mt-10">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`${buttonClasses} w-full tablet:w-auto`}
        >
          Start a project
        </button>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div
        ref={formRef}
        className="mt-10 p-6 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-900 dark:text-green-100"
      >
        <h3 className="text-2xl text-bold">Message sent 🎉</h3>
        <p className="mt-2 text-lg opacity-80">
          Thanks for reaching out. I&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} className="mt-10" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input type="hidden" name="_t" value={form._t} readOnly />

      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2">
        <div className="flex flex-col">
          <label className="text-sx opacity-50">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className={inputClasses}
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sx opacity-50">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="flex flex-col mt-4">
        <label className="text-sx opacity-50">Subject (optional)</label>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="What is this about?"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col mt-4">
        <label className="text-sx opacity-50">Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          minLength={10}
          rows={5}
          placeholder="Tell me about your project or idea…"
          className={`${inputClasses} resize-y`}
        />
      </div>

      {status === "error" && (
        <p className="mt-3 text-red-500" role="alert">
          {error}
        </p>
      )}

      <div className="flex items-center gap-2 mt-6">
        <button
          type="submit"
          disabled={status === "loading"}
          className={`${buttonClasses} disabled:opacity-50`}
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-sm text-sm opacity-50 hover:opacity-100 link"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ContactForm;