import ESimNavbar from '../../components/esim/ESimNavbar';
import ESimHero from '../../components/esim/ESimHero';
import ESimDestinations from '../../components/esim/ESimDestinations';
import ESimHowItWorks from '../../components/esim/ESimHowItWorks';
import ESimWhyChooseUs from '../../components/esim/ESimWhyChooseUs';
import ESimDevices from '../../components/esim/ESimDevices';
import ESimVsPhysical from '../../components/esim/ESimVsPhysical';
import ESimFAQ from '../../components/esim/ESimFAQ';
import ESimCTA from '../../components/esim/ESimCTA';
import ESimFooter from '../../components/esim/ESimFooter';

export default function ESim() {
  return (
    <div className="bg-[#071120] min-h-screen overflow-x-hidden">
      <ESimNavbar />
      <main>
        <ESimHero />
        <ESimDestinations />
        <ESimHowItWorks />
        <ESimWhyChooseUs />
        <ESimDevices />
        <ESimVsPhysical />
        <ESimFAQ />
        <ESimCTA />
      </main>
      <ESimFooter />
    </div>
  );
}
