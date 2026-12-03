import { createPageMetadata } from '@/lib/metadata';
import LandingOpening from '@/components/home/LandingOpening';
import HomeHero from '@/components/home/HomeHero';
import BarangaSiteHome from '@/components/home/BarangaSiteHome';
import HomeScrollMotion from '@/components/home/HomeScrollMotion';
import HomeVideoBackdrop from '@/components/home/HomeVideoBackdrop';
import { HOME_VIDEO_POSTER } from '@/config/siteConfig';

export const metadata = createPageMetadata({
  title: 'Residential Land & Plot Advisory | 3VENI SPHERE',
  description:
    'Explore residential land with 3VENI SPHERE. See the Baranga site and ask about plot sizes, access, documents or arranging a visit.',
  path: '/',
  image: HOME_VIDEO_POSTER.src,
  imageSize: { width: HOME_VIDEO_POSTER.width, height: HOME_VIDEO_POSTER.height },
});

export default function HomePage() {
  return (
    <div className="home-page">
      <HomeScrollMotion>
        <div className="relative isolate bg-[#252718] text-ivory" data-home-video-section>
          <HomeVideoBackdrop />
          <LandingOpening />
          <HomeHero />
        </div>
        <BarangaSiteHome />
      </HomeScrollMotion>
    </div>
  );
}
