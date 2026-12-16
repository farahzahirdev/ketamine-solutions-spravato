import { Faq } from "@/components/Faq";
import { Financing } from "@/components/Financing";
import { Fit } from "@/components/Fit";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { Qualify } from "@/components/Qualify";
import { Reviews } from "@/components/Reviews";
import { SkipLink } from "@/components/SkipLink";
import { Steps } from "@/components/Steps";
import { Team } from "@/components/Team";

export default function Page() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main-content">
        <Hero />
        <Fit />
        <Steps />
        <Team />
        <Reviews />
        <Financing />
        <Faq />
        <Qualify />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
