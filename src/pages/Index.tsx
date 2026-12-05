import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { Solutions } from '@/components/landing/Solutions';
import { Methodology } from '@/components/landing/Methodology';
import { UseCases } from '@/components/landing/UseCases';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-brand-primary-deep">
      <a
        href="#soluciones"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-brand-accent focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-brand-ink"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Solutions />
        <Methodology />
        <UseCases />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}