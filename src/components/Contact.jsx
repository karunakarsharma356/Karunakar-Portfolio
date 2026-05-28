import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_tj00ae7",
        "template_e74bf0t",
        form.current,
        "87AsqgwPxohkL6pxv"
      )
      .then(
        () => {
          alert("Message Sent Successfully 🚀");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message ❌");
          console.log(error.text);
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white flex justify-center items-center px-6 py-20"
    >
      <div className="w-full max-w-4xl bg-[#0f0f17] border border-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl">

        <h2 className="text-5xl font-bold mb-3">
          Send a Message
        </h2>

        <p className="text-gray-400 text-lg mb-10">
          Tell me what you’re building or what role you’re hiring for.
        </p>

        <form ref={form} onSubmit={sendEmail} className="space-y-8">

          {/* Name */}
          <div>
            <label className="block text-2xl font-semibold mb-3">
              Name
            </label>

            <input
              type="text"
              name="user_name"
              placeholder="Your full name"
              required
              className="w-full bg-[#1c1c25] border border-gray-700 rounded-2xl px-6 py-5 text-xl outline-none focus:border-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-2xl font-semibold mb-3">
              Email
            </label>

            <input
              type="email"
              name="user_email"
              placeholder="you@example.com"
              required
              className="w-full bg-[#1c1c25] border border-gray-700 rounded-2xl px-6 py-5 text-xl outline-none focus:border-blue-500"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-2xl font-semibold mb-3">
              Message
            </label>

            <textarea
              name="message"
              placeholder="Let's build something meaningful..."
              rows="6"
              required
              className="w-full bg-[#1c1c25] border border-gray-700 rounded-2xl px-6 py-5 text-xl outline-none focus:border-blue-500 resize-none"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-5 rounded-2xl text-2xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 transition duration-300"
          >
             Send Message
          </button>

        </form>
      </div>
    </section>
  );
}