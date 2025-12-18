import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import ProblemSection from '@/components/landing/ProblemSection';
import ServicesGrid from '@/components/landing/ServicesGrid';
import WorkflowSection from '@/components/landing/WorkflowSection';
import UseCasesSection from '@/components/landing/UseCasesSection';
import SecuritySection from '@/components/landing/SecuritySection';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen relative selection:bg-[#83E9FF] selection:text-[#0B0E14] overflow-hidden">

        {/* Global Background Effects */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/20 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] bg-brand-tertiary/40 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[30%] bg-brand-secondary/40 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10">
          <HeroSection />
          <ProblemSection />
          <ServicesGrid />
          <WorkflowSection />
          <UseCasesSection />
          <SecuritySection />
        </div>
      </main>
      <Footer />
    </>
  );
}
