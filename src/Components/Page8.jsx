import React, { useState } from "react";

export default function Page8() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What services does Sysmorph provide?",
      a: "Sysmorph specializes in cloud-based web and mobile development, DevOps automation, CRM/ERP solutions, and UI/UX design for modern businesses.",
    },
    {
      q: "How can I start a project with Sysmorph?",
      a: "Simply reach out via our contact page or email. We’ll schedule a discovery call to understand your goals and provide a tailored plan.",
    },
    {
      q: "Do you offer long-term maintenance or support?",
      a: "Yes, we provide full post-launch support, monitoring, and continuous improvement plans to ensure your systems perform at their best.",
    },
    {
      q: "What technologies does your team use?",
      a: "Our stack includes React, Node.js, AWS, Docker, Kubernetes, Java, and various modern frameworks and CI/CD tools.",
    },
    {
      q: "Can Sysmorph help with product design and branding?",
      a: "Absolutely. Our design team focuses on clean UX/UI design, brand identity, and user-centric product experiences.",
    },
    {
      q: "Where is Sysmorph located?",
      a: "We are based in Jaipur, India — serving clients globally with remote collaboration and modern communication tools.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faqs" className="w-full min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white px-6 md:px-20 py-20 font-sans flex flex-col items-center">
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-12 text-center">
        Frequently Asked Questions
      </h1>
      <p className="text-gray-300 text-lg text-center mb-16 max-w-3xl">
        Have any questions left? Here are some common queries we’ve answered for
        you.
      </p>

      {/* FAQ Section */}
      <div className="w-full max-w-4xl space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition hover:bg-white/10"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-6 text-left"
            >
              <span className="text-lg md:text-xl font-semibold text-cyan-300">
                {faq.q}
              </span>
              <span
                className={`text-2xl transition-transform duration-300 ${
                  openIndex === index ? "rotate-45 text-cyan-400" : "rotate-0"
                }`}
              >
                +
              </span>
            </button>

            {openIndex === index && (
              <div className="px-6 pb-6 text-gray-300 text-base leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Text */}
      <p className="text-gray-400 text-center mt-20 text-sm italic">
        Didn’t find what you were looking for? Feel free to contact us directly
        — we’d love to help!
      </p>
    </div>
  );
}
