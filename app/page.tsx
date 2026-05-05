import { Benefits } from '@/components/Benefits';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { Format } from '@/components/Format';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Benefits />
      <Format />
      <CTA />
      <Footer />
    </main>
  );
}
