import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { MuxVideoPlayer } from "@/components/MuxVideoPlayer";
import { BOOKING_URL, CLIENT_PROFILES, MUX_POSTER_URL } from "@/lib/coldclips-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "COLDCLIPS | Content systems for business growth" },
      {
        name: "description",
        content:
          "We handle the ideas, strategy, scripting and editing behind your content. You focus on showing up on camera while we build a consistent content system designed to attract potential clients and help turn your content investment into business growth.",
      },
      { property: "og:title", content: "COLDCLIPS | Content systems for business growth" },
      {
        property: "og:description",
        content:
          "We handle the ideas, strategy, scripting and editing behind your content. You focus on showing up on camera while we build a consistent content system designed to attract potential clients and help turn your content investment into business growth.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: MUX_POSTER_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: MUX_POSTER_URL },
    ],
  }),
  component: Index,
});

function BookingButton() {
  return (
    <Button
      asChild
      size="lg"
      className="w-full max-w-[34.45rem] rounded-md text-lg font-bold shadow-none transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none"
    >
      <a href={BOOKING_URL} target="_blank" rel="noreferrer">
        Book a call
      </a>
    </Button>
  );
}

function Index() {
  return (
    <div className="coldclips-page">
      <main className="coldclips-main">
        <section className="coldclips-hero" aria-labelledby="coldclips-title">
          <p className="coldclips-eyebrow">
            Strategized content for{" "}
            <span className="coldclips-eyebrow-extrabold">businesses</span>
          </p>
          <h1 id="coldclips-title">
            <span className="coldclips-headline-line">
              I'll Take Over Your Entire <span className="coldclips-accent">Content</span>
            </span>{" "}
            <span className="coldclips-headline-line">
              <span className="coldclips-accent">System</span> From Strategy And{" "}
              <span className="coldclips-accent">Scripting</span> To
            </span>{" "}
            <span className="coldclips-headline-line">
              Editing All You Have To Do Is <span className="coldclips-accent">Show Up</span>
            </span>{" "}
            <span className="coldclips-headline-line">
              And Record While We <span className="coldclips-accent">Handle The Rest</span>
            </span>
          </h1>
          <p className="coldclips-description">
            <span className="coldclips-description-line">
              If you're investing $2K in editing, I'll help you get $4K extra revenue.
            </span>{" "}
            <span className="coldclips-description-line">
              If you're investing $4K, I'll help you get $8K.
            </span>
          </p>
        </section>

        <section className="coldclips-video-section" aria-label="COLDCLIPS sales video">
          <MuxVideoPlayer />
          <div className="coldclips-video-cta">
            <BookingButton />
          </div>
        </section>

        <section className="coldclips-clients" aria-labelledby="client-heading">
          <h2 id="client-heading">Clients Who Installed The Strategized Content</h2>
          <div className="coldclips-client-grid">
            {CLIENT_PROFILES.map((client) => (
              <article className="coldclips-client-card" key={client.name}>
                <img
                  src={client.image}
                  alt={`${client.name} client portrait`}
                  loading="lazy"
                  decoding="async"
                />
                <h3>{client.name}</h3>
              </article>
            ))}
          </div>
        </section>

        <div className="coldclips-final-cta">
          <BookingButton />
        </div>
      </main>

      <footer className="coldclips-footer">
        <p className="coldclips-copyright">© COLDCLIPS Private Limited. All rights reserved.</p>
        <p>Email: coldclips.gg@gmail.com · Instagram: @coldclips.agency · YouTube: @coldclips.agency</p>
        <p className="coldclips-disclaimer">
          Disclaimer: The sales data presented on this page reflects our own figures and, in some
          instances, those of our past and current clients. It is important to recognize that these
          outcomes are not the norm. We are not suggesting that you will mirror these results or
          achieve any specific outcome. Engaging in any business venture involves risks, along with
          the need for substantial ongoing effort and action.
        </p>
      </footer>
    </div>
  );
}
