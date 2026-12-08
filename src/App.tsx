import { useState } from 'react';
import Ticker from './components/Ticker';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Sip from './components/Sip';
import News from './components/News';
import Callback from './components/Callback';
import Faq from './components/Faq';
import Footer from './components/Footer';
import LeadPopup from './components/LeadPopup';
import Disclaimer from './components/Disclaimer';


export default function App() {
  const [interest, setInterest] = useState('');
  const askSipHelp = () => {
    setInterest('Mutual Funds & SIPs');
    document.getElementById('callback')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('cb-name')?.focus({ preventScroll: true }), 700);
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Ticker />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <WhyUs />
        <Sip onAskHelp={askSipHelp} />
        <News />
        <Callback interest={interest} setInterest={setInterest} />
        <Faq />
      </main>
      <Footer />
      <LeadPopup />
      <Disclaimer />
    </>
  );
}
