import PageBreadcrumb from "@/components/corporate/PageBreadcrumb";

const STATS = [
  { value: "2022", label: "Year Founded" },
  { value: "100k+", label: "Active Clients" },
  { value: "15+", label: "Flagship Stores" },
  { value: "100%", label: "Cruelty Free" },
];

const VALUES = [
  {
    icon: "bi-shield-check",
    title: "Impeccable Quality",
    text: "We work alongside premier artisans, selecting double-twist cotton yarns, premium grade leathers, and highly robust custom zippers.",
  },
  {
    icon: "bi-globe-americas",
    title: "Responsible Creation",
    text: "Minimizing environmental impact is non-negotiable. We rely on organic dyes, recycle water in factories, and plant trees on every checkout.",
  },
  {
    icon: "bi-cpu",
    title: "Digital Innovation",
    text: "From smooth mobile browsing systems to smart sizing solutions, we design tech to elevate custom shopping and eliminate guesswork.",
  },
  {
    icon: "bi-people",
    title: "Inclusivity & Union",
    text: "Fashion belongs to everyone. We celebrate unique voices in our workspace and design broad fits tailored to real human bodies.",
  },
];

const TIMELINE = [
  {
    side: "left",
    year: "2022",
    title: "The Conception",
    text: "Launched with an initial capsule collection of 12 organic-cotton premium basics. Sold out in 14 days.",
  },
  {
    side: "right",
    year: "2023",
    title: "Series Seed & Expansion",
    text: "Raised Seed round funding to expand categories into lifestyle, premium outerwear, and footwear.",
  },
  {
    side: "left",
    year: "2024",
    title: "First Flagship Outlets",
    text: "Opened experiential omnichannel flagships in Bengaluru and Mumbai, blending tactile fitting rooms with instant digital checkout.",
  },
  {
    side: "right",
    year: "2025",
    title: "100% Sustainability Milestone",
    text: "Transitioned 100% of cotton apparel production lines to GOTS-certified organic cotton, and offset carbon footprint across logistics.",
  },
];

const TEAM = [
  {
    name: "Samantha Nair",
    role: "CEO & Co-Founder",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=600&fit=crop&q=80",
    socials: [
      { icon: "bi-linkedin", label: "LinkedIn" },
      { icon: "bi-twitter-x", label: "Twitter" },
    ],
  },
  {
    name: "Vikram Malhotra",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&q=80",
    socials: [
      { icon: "bi-linkedin", label: "LinkedIn" },
      { icon: "bi-instagram", label: "Instagram" },
    ],
  },
  {
    name: "Elena Rostova",
    role: "Chief of Technology",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=600&fit=crop&q=80",
    socials: [
      { icon: "bi-linkedin", label: "LinkedIn" },
      { icon: "bi-github", label: "Github" },
    ],
  },
  {
    name: "Arjun Mehta",
    role: "Head of Sustainability",
    image:
      "https://images.unsplash.com/photo-1620122303020-43ec4b6cf7f8?w=500&h=600&fit=crop&q=80",
    socials: [
      { icon: "bi-linkedin", label: "LinkedIn" },
      { icon: "bi-twitter-x", label: "Twitter" },
    ],
  },
];

export default function AboutUs() {
  return (
    <>
      <PageBreadcrumb label="About Us" />

      <section className="about-hero">
        <div className="about-hero-pattern" />
        <div className="container position-relative">
          <h1 className="about-hero-title">Elevating Everyday Style</h1>
          <p className="about-hero-desc">
            Discover the story behind Axvero, our commitment to exceptional design, sustainable
            operations, and how we are crafting the future of fashion.
          </p>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="story-img-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80"
                  alt="Axvero design process"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <span className="text-purple fw-bold uppercase letter-spacing-1 mb-2 d-inline-block">
                THE JOURNEY
              </span>
              <h2 className="h1 fw-bold mb-4" style={{ color: "var(--clr-dark)" }}>
                Redefining Luxury & Streetwear
              </h2>
              <p className="text-muted mb-3">
                Axvero was born in 2022 out of a simple realization: high-end premium fashion
                shouldn&apos;t be inaccessible, and sustainable manufacturing shouldn&apos;t be an
                after-thought. We envisioned a brand that blends the rebellious energy of modern
                streetwear with the meticulous craft of heritage tailoring.
              </p>
              <p className="text-muted mb-4">
                Every piece we offer is a product of rigorous detailing, ethical raw material
                procurement, and a pursuit of longevity. We don&apos;t build fast fashion; we design
                staples that hold stories, season after season.
              </p>
              <div className="row g-4 mt-2">
                {STATS.map((stat) => (
                  <div key={stat.label} className="col-6 col-sm-3">
                    <div className="text-center text-sm-start">
                      <h3 className="fw-bold mb-0 text-purple" style={{ fontSize: "2rem" }}>
                        {stat.value}
                      </h3>
                      <p className="small text-muted mb-0">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light border-top border-bottom">
        <div className="container py-4">
          <div className="text-center max-width-600 mx-auto mb-5">
            <span className="text-purple fw-bold uppercase letter-spacing-1 mb-2 d-inline-block">
              WHAT DRIVES US
            </span>
            <h2 className="h1 fw-bold" style={{ color: "var(--clr-dark)" }}>
              Our Core Values
            </h2>
            <p className="text-muted">
              These pillars anchor every decision we make, from sourcing cotton to building digital
              shopping experiences.
            </p>
          </div>
          <div className="row g-4">
            {VALUES.map((value) => (
              <div key={value.title} className="col-lg-3 col-md-6">
                <div className="value-card">
                  <div className="value-icon">
                    <i className={`bi ${value.icon}`} />
                  </div>
                  <h3 className="h5 fw-bold mb-3">{value.title}</h3>
                  <p className="text-muted mb-0">{value.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="text-center max-width-600 mx-auto mb-5">
            <span className="text-purple fw-bold uppercase letter-spacing-1 mb-2 d-inline-block">
              THE PROGRESSION
            </span>
            <h2 className="h1 fw-bold" style={{ color: "var(--clr-dark)" }}>
              How We Grew
            </h2>
            <p className="text-muted">
              A timeline of the critical moments that shaped our journey and brand identity.
            </p>
          </div>
          <div className="timeline-wrapper">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className={`timeline-container timeline-${item.side}`}
              >
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h4 className="fw-bold mb-2">{item.title}</h4>
                  <p className="text-muted mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light border-top">
        <div className="container py-4">
          <div className="text-center max-width-600 mx-auto mb-5">
            <span className="text-purple fw-bold uppercase letter-spacing-1 mb-2 d-inline-block">
              THE PEOPLE
            </span>
            <h2 className="h1 fw-bold" style={{ color: "var(--clr-dark)" }}>
              Meet the Leaders
            </h2>
            <p className="text-muted">
              A dedicated group of fashion disruptors, engineering innovators, and sustainability
              advocates.
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            {TEAM.map((member) => (
              <div key={member.name} className="col-lg-3 col-md-6 col-sm-10">
                <div className="team-card">
                  <div className="team-img-wrapper">
                    <img src={member.image} alt={member.name} />
                    <div className="team-socials">
                      {member.socials.map((social) => (
                        <a
                          key={social.label}
                          href="#"
                          className="team-social-link"
                          aria-label={social.label}
                          onClick={(e) => e.preventDefault()}
                        >
                          <i className={`bi ${social.icon}`} />
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="team-body">
                    <h4 className="team-name">{member.name}</h4>
                    <p className="team-role">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
