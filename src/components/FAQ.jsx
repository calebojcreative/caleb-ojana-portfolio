import { useState } from "react";

const questions = [
  {
    question: "What technologies do you work with?",
    answer:
      "I work with HTML, CSS, JavaScript, React, Redux, NextJS, Git, ExpressJS, NodeJS, Supabase, MongoDB, Mongoose and others. I continue to expand my knowledge as I develop my full-stack engineering skills.",
  },
  {
    question: "Do you build responsive websites?",
    answer:
      "Yes. I aim to build websites that adapt to different screen sizes, including desktops, tablets, and mobile devices.",
  },
  {
    question: "Can you work on existing websites?",
    answer:
      "Yes. I can help improve existing frontend interfaces, implement new features, and make user experiences more intuitive.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "The timeline depends on the size and complexity of the project. After understanding your requirements, I can provide a realistic estimated timeline.",
  },
  {
    question: "How can I start a project with you?",
    answer:
      "You can reach me through the contact section of this website. Share your idea and project requirements, and we can discuss the next steps.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  function handleToggle(index) {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="section-heading">
          <span className="section-label">GOT QUESTIONS?</span>
          <h2>Frequently Asked Questions</h2>
          <p>A few things you might want to know before getting started.</p>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <article className="faq-item" key={item.question}>
              <button
                className="faq-question"
                onClick={() => handleToggle(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
