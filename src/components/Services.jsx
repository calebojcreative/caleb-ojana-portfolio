import { useState } from "react";

const services = [
  {
    number: "01",
    title: "Full-Stack Web Development",
    description:
      "End-to-end web applications built with modern technologies, combining intuitive frontend experiences with reliable backend functionality.",
    prices: {
      NGN: 800000,
      USD: 1000,
    },
    features: [
      "Custom web applications",
      "Frontend and backend integration",
      "Database and authentication",
      "Deployment and optimization",
    ],
  },
  {
    number: "02",
    title: "API & Backend Development",
    description:
      "Reliable backend systems and APIs designed to power modern applications, manage data efficiently, and support seamless integrations.",
    prices: {
      NGN: 500000,
      USD: 700,
    },
    features: [
      "REST API development",
      "Database design and integration",
      "Authentication and authorization",
      "Server-side functionality",
    ],
  },
  {
    number: "03",
    title: "UI Engineering",
    description:
      "Responsive, accessible interfaces engineered with attention to detail, thoughtful interactions, and performance across devices.",
    prices: {
      NGN: 350000,
      USD: 500,
    },
    features: [
      "Responsive interface development",
      "React component development",
      "Interactive user experiences",
      "Frontend performance optimization",
    ],
  },
  {
    number: "04",
    title: "Technical Consultation",
    description:
      "Practical technical guidance to help you evaluate ideas, choose the right technologies, solve development challenges, and plan your next steps.",
    prices: {
      NGN: 50000,
      USD: 70,
    },
    features: [
      "Project planning and technical direction",
      "Technology stack recommendations",
      "Code and architecture reviews",
      "Development guidance",
    ],
  },
];

function Services() {
  const [currency, setCurrency] = useState("NGN");

  function formatPrice(amount) {
    return new Intl.NumberFormat(currency === "NGN" ? "en-NG" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="section-heading">
          <span className="section-label">WHAT I OFFER</span>
          <h2>Services & Expertise</h2>
          <p>
            From building complete web applications to engineering seamless
            digital experiences, I help turn ideas into functional solutions.
          </p>
        </div>

        <div className="services-pricing-switch">
          <span>SHOW PRICES IN</span>

          <div className="currency-toggle">
            <button
              type="button"
              className={currency === "NGN" ? "active" : ""}
              onClick={() => setCurrency("NGN")}
              aria-pressed={currency === "NGN"}
            >
              ₦ NGN
            </button>

            <button
              type="button"
              className={currency === "USD" ? "active" : ""}
              onClick={() => setCurrency("USD")}
              aria-pressed={currency === "USD"}
            >
              $ USD
            </button>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const price = service.prices[currency];

            return (
              <article className="service-card" key={service.number}>
                <span className="service-number">{service.number}</span>

                <h3>{service.title}</h3>

                <div className="service-price">
                  {price !== null
                    ? `From ${formatPrice(price)}`
                    : "Pricing on request"}
                </div>

                <p className="service-description">{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="service-link">
                  Discuss a project →
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
