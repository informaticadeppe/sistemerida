import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { Solutions } from '@/components/landing/Solutions';
import { Methodology } from '@/components/landing/Methodology';
import { UseCases } from '@/components/landing/UseCases';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';
import { DiagnosticProvider } from '@/components/landing/DiagnosticDialog';

const Index = () => (
  <DiagnosticProvider>
    <div className="min-h-screen bg-brand-canvas">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <ProblemSolution />
        <Solutions />
        <Methodology />
        <UseCases />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  </DiagnosticProvider>
);

export default Index;