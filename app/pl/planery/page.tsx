import LandingPage, { landingMetadata } from '@/components/LandingPage';
import { getLanding } from '@/data/landings';

const landing = getLanding('pl', 'planery');

export const metadata = landingMetadata(landing);

export default function Page() {
  return <LandingPage landing={landing} />;
}
