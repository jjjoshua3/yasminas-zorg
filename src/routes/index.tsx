import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/about";
import { Approach } from "@/components/site/approach";
import { Contact } from "@/components/site/contact";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header, type GoTarget } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { PrivacyDialog } from "@/components/site/privacy-dialog";
import { Services } from "@/components/site/services";
import { Story } from "@/components/site/story";
import { buildJsonLd, site, type Audience } from "@/data/siteContent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.pageTitle },
      { name: "description", content: site.pageDescription },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildJsonLd()),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [audience, setAudience] = useState<Audience>("client");
  const [contactTab, setContactTab] = useState<Audience>("client");
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#instellingen") setAudience("org");
  }, []);

  function go(target: GoTarget) {
    if (target.audience) setAudience(target.audience);
    if (target.contact) setContactTab(target.contact);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      document.getElementById(target.id)?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
      if (target.id !== "inhoud") {
        history.replaceState(null, "", `#${target.id}`);
      }
    });
  }

  return (
    <>
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-paper focus:px-4 focus:py-3 focus:text-ink"
      >
        Ga direct naar inhoud
      </a>
      <Header onGo={go} />
      <main id="inhoud">
        <Hero onGo={go} />
        <Story />
        <Services />
        <About />
        <Approach audience={audience} onAudience={setAudience} onGo={go} />
        <Faq />
        <Contact tab={contactTab} onTab={setContactTab} onPrivacy={() => setPrivacyOpen(true)} />
      </main>
      <Footer onGo={go} onPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyDialog open={privacyOpen} onOpenChange={setPrivacyOpen} />
    </>
  );
}
