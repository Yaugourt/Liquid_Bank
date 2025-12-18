import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import HowItWorks from '@/components/HowItWorks';
import WhyLiquidBank from '@/components/WhyLiquidBank';
import ForWho from '@/components/ForWho';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <WhyLiquidBank />
        <ForWho />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
