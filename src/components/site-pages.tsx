import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Dna,
  Eye,
  HeartPulse,
  House,
  Mail,
  ShieldCheck,
  Stethoscope,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  familyPhotos,
  journalEntries,
  puppyPhotos,
} from "@/lib/site-content";

function ApplyLink({ outline = false }: { outline?: boolean }) {
  return (
    <Button
      asChild
      size="lg"
      variant={outline ? "outline" : "default"}
      className={outline ? "editorial-button editorial-button--outline" : "editorial-button"}
    >
      <Link to="/puppies" hash="application">
        Apply for a puppy <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

function PageIntro({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className={`site-container page-hero ${image ? "page-hero--split" : "page-hero--center"}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-lede">{description}</p>
      </div>
      {image && <img className="page-hero-image" src={image} alt={imageAlt ?? ""} />}
    </section>
  );
}

function ClosingBand({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="closing-band">
      <div className="site-container">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="closing-title">{title}</h2>
        <p className="closing-copy">{text}</p>
        <ApplyLink />
      </div>
    </section>
  );
}

function JournalPreview() {
  return (
    <div className="journal-grid">
      {journalEntries.map((entry) => (
        <article className="journal-card" key={entry.title}>
          <img className="journal-card-image" src={entry.image} alt={entry.alt} loading="lazy" />
          <div className="journal-card-body">
            <p className="journal-card-eyebrow">{entry.category}</p>
            <h3>{entry.title}</h3>
            <p>{entry.summary}</p>
            <Link className="text-link" to="/blog">
              More from the journal <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HomePage() {
  const principles = [
    {
      icon: <ShieldCheck aria-hidden="true" />,
      title: "Clear health conversations",
      text: "Ask about the health plan, the tests recommended for the breed, and the records behind each pairing.",
    },
    {
      icon: <House aria-hidden="true" />,
      title: "A considered beginning",
      text: "Early care is shaped around a safe environment, gentle handling, and room to grow at a natural pace.",
    },
    {
      icon: <UsersRound aria-hidden="true" />,
      title: "The right family fit",
      text: "Good matching begins with listening to the family and thinking about the life a puppy will join.",
    },
  ];

  return (
    <main>
      <section className="home-hero">
        <div className="site-container home-hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">A warm beginning, built on trust</p>
            <h1 className="display-title">Little paws. Big, beautiful beginnings.</h1>
            <p className="hero-lede">
              Thoughtfully raised puppies, open conversations, and a gentle start toward a lifetime
              of companionship.
            </p>
            <div className="hero-actions">
              <ApplyLink />
              <Link className="text-link" to="/puppies">
                Meet the puppies <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-note">
              <HeartPulse aria-hidden="true" /> Care and wellbeing come first.
            </p>
          </div>
          <figure className="hero-image-frame">
            <img
              className="hero-image"
              src={puppyPhotos[1].src}
              alt="Two young curly-coated puppies looking toward the camera together."
              fetchPriority="high"
            />
            <figcaption className="photo-caption">A softer start to a big love.</figcaption>
          </figure>
        </div>
      </section>

      <section className="editorial-intro">
        <div className="site-container intro-grid">
          <img
            className="intro-image"
            src={familyPhotos.familyDogs.src}
            alt={familyPhotos.familyDogs.alt}
            loading="lazy"
          />
          <div>
            <p className="section-kicker">A little about our approach</p>
            <h2 className="section-title">Good beginnings are made with care.</h2>
            <p className="section-copy">
              Responsible breeding is about more than a first hello. It means making thoughtful
              choices, learning from veterinary guidance, and helping each puppy find a home that
              feels right.
            </p>
            <div className="inline-actions" style={{ marginTop: "1.5rem" }}>
              <Button asChild variant="outline" className="editorial-button editorial-button--outline">
                <Link to="/about">
                  About the approach <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="principles-section">
        <div className="site-container">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">A thoughtful way forward</p>
              <h2 className="section-title">Care, in every little detail.</h2>
            </div>
            <Link className="text-link" to="/health-testing">
              Explore health testing <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="principle-grid">
            {principles.map((principle) => (
              <article className="principle-item" key={principle.title}>
                <span className="principle-icon">{principle.icon}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-preview">
        <div className="site-container">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">A few sweet moments</p>
              <h2 className="section-title">Little lives, just beginning.</h2>
            </div>
            <Link className="text-link" to="/puppies">
              See all puppy photos <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="preview-grid">
            {puppyPhotos.slice(0, 3).map((photo) => (
              <figure className="preview-photo" key={photo.caption}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>
                  {photo.caption}<span>{photo.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="journal-preview">
        <div className="site-container">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">Notes for the journey</p>
              <h2 className="section-title">A little guidance goes a long way.</h2>
            </div>
            <Link className="text-link" to="/blog">
              Visit the journal <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <JournalPreview />
        </div>
      </section>

      <ClosingBand
        eyebrow="The next little step"
        title="Start with a conversation."
        text="Share a little about the home you hope to offer, and begin a thoughtful conversation about finding the right fit."
      />
    </main>
  );
}

export function PuppiesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="A peek into puppy life"
        title="Puppies"
        description="A few real moments from the early weeks. For current availability and future plans, please get in touch for the latest information."
        image={puppyPhotos[2].src}
        imageAlt={puppyPhotos[2].alt}
      />
      <section className="site-container gallery-section">
        <div className="gallery-grid">
          {puppyPhotos.map((photo) => (
            <figure className="gallery-tile" key={photo.caption}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>
                {photo.caption}<span>{photo.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <section className="application-panel" id="application" aria-labelledby="application-heading">
          <div>
            <h2 id="application-heading">A puppy application starts with a conversation.</h2>
            <p>
              The application form link will be added here before launch. Until then, send a note
              through the contact page to ask about the current process.
            </p>
            <p className="application-note">Application form link to be added before launch.</p>
          </div>
          <Button asChild variant="outline" className="editorial-button editorial-button--outline">
            <Link to="/contact">
              Contact the breeder <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>
      </section>
    </main>
  );
}

export function AboutPage() {
  const values = [
    {
      title: "Wellbeing before appearance",
      text: "Health, temperament, and the everyday needs of each dog guide responsible breeding choices.",
    },
    {
      title: "Thoughtful early care",
      text: "A calm, clean environment and kind handling help make the beginning feel secure.",
    },
    {
      title: "A considered match",
      text: "Honest conversations help families understand what life with a puppy asks of them.",
    },
  ];

  return (
    <main>
      <PageIntro
        eyebrow="The heart behind the care"
        title="About"
        description="A considered approach to raising healthy, well-loved puppies—with careful choices, honest conversations, and each dog’s wellbeing at the center."
        image={familyPhotos.familyDogs.src}
        imageAlt={familyPhotos.familyDogs.alt}
      />
      <section className="site-container content-section">
        <p className="section-kicker">The values that guide us</p>
        <h2 className="section-title">A good match begins long before go-home day.</h2>
        <p className="section-copy">
          Responsible breeding is an ongoing commitment: to health, to kind early experiences, and
          to helping each puppy find a family ready for the years ahead.
        </p>
        <div className="values-grid">
          {values.map((value, index) => (
            <article className="value-item" key={value.title}>
              <span>0{index + 1}</span>
              <h2>{value.title}</h2>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>
      <ClosingBand
        eyebrow="A personal hello"
        title="Let’s get to know one another."
        text="Every family has its own story. A first conversation is a lovely place to begin."
      />
    </main>
  );
}

const healthChecks: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: <Activity aria-hidden="true" />,
    title: "Hip evaluation",
    text: "For breeds where it is recommended, a veterinarian or specialist can assess hip structure and advise on appropriate screening.",
  },
  {
    icon: <Eye aria-hidden="true" />,
    title: "Eye examination",
    text: "A qualified veterinary eye examination may help identify inherited eye conditions and guide responsible pairing decisions.",
  },
  {
    icon: <HeartPulse aria-hidden="true" />,
    title: "Cardiac screening",
    text: "A veterinary heart assessment can be included when breed guidance or a dog’s health history makes it appropriate.",
  },
  {
    icon: <Dna aria-hidden="true" />,
    title: "DNA testing",
    text: "Breed-relevant DNA panels can identify inherited variants and help breeders understand a dog’s genetic results.",
  },
  {
    icon: <Stethoscope aria-hidden="true" />,
    title: "Veterinary care",
    text: "Regular veterinary care supports overall health and helps determine which tests are suitable for each breeding dog.",
  },
  {
    icon: <ShieldCheck aria-hidden="true" />,
    title: "Clear records",
    text: "Families can ask which screenings were completed, who performed them, and review the parents’ documentation.",
  },
];

export function HealthTestingPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Good questions. Clear records."
        title="Health Testing"
        description="Health testing is one part of responsible breeding. The right plan depends on breed-specific guidance, each dog, and veterinary advice."
      />
      <section className="site-container content-section">
        <h2 className="section-title">What to ask about.</h2>
        <p className="section-copy">
          These examples are a starting point for a conversation—not a claim that every test applies
          to every breed or has been completed for this program.
        </p>
        <p className="health-note">
          Testing recommendations vary. Ask which screenings are appropriate for the breed, request
          the parents’ records, and review the plan with a veterinarian.
        </p>
        <div className="health-grid">
          {healthChecks.map((check) => (
            <article className="health-item" key={check.title}>
              <span className="health-icon">{check.icon}</span>
              <div>
                <h2>{check.title}</h2>
                <p>{check.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ClosingBand
        eyebrow="Open conversations matter"
        title="Ask, review, and feel informed."
        text="A responsible conversation welcomes questions about health, care, and the records behind each breeding decision."
      />
    </main>
  );
}

function JournalDisclosure({
  title,
  category,
  text,
}: {
  title: string;
  category: string;
  text: string;
}) {
  return (
    <details className="journal-entry">
      <summary>
        <p className="journal-card-eyebrow">{category}</p>
        <h2>{title}</h2>
      </summary>
      <div className="journal-entry-body">
        <p>{text}</p>
      </div>
    </details>
  );
}

export function BlogPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Notes for puppy people"
        title="Blog"
        description="Thoughtful reading for the questions that come with welcoming a puppy—care, preparation, and conversations about health."
        image={journalEntries[0].image}
        imageAlt={journalEntries[0].alt}
      />
      <section className="site-container content-section">
        <p className="section-kicker">The journal</p>
        <h2 className="section-title">Small steps, happier beginnings.</h2>
        <div className="journal-list">
          {journalEntries.map((entry) => (
            <JournalDisclosure
              key={entry.title}
              title={entry.title}
              category={entry.category}
              text={entry.summary}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Your message</label>
        <textarea id="contact-message" name="message" rows={5} required />
      </div>
      <Button className="editorial-button form-submit" type="submit">
        Send a message <ArrowRight aria-hidden="true" />
      </Button>
      <p className="page-bottom-note" id="contact-form-note">
        Preview form only. Messages are not delivered until a contact inbox is connected.
      </p>
      {submitted && (
        <p className="form-notice" role="status">
          Thanks for reaching out. This preview does not send messages yet; the breeder’s inbox
          needs to be connected before launch.
        </p>
      )}
    </form>
  );
}

export function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="We’d love to hear from you"
        title="Contact"
        description="Questions about the puppies, health testing, or the right fit for your home? Start with a note."
      />
      <section className="site-container contact-grid">
        <div className="contact-side">
          <h2>A friendly hello goes a long way.</h2>
          <p>
            Share what you are hoping for and any questions you would like to ask. Contact details
            will be added before the site is launched.
          </p>
          <div className="contact-detail">
            <Mail aria-hidden="true" />
            <span>Email address to be added before launch</span>
          </div>
          <p className="page-bottom-note">
            The contact form is a visual preview and is not connected to an inbox.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}