import { ClosingCta } from '@/app/home/closing-cta';
import { Estimate } from '@/app/home/estimate';
import { Hero } from '@/app/home/hero';
import { Reviews } from '@/app/home/reviews';
import { ServiceArea } from '@/app/home/service-area';
import { Services } from '@/app/home/services';
import { WhyUs } from '@/app/home/why-us';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Estimate />
      <WhyUs />
      <Reviews />
      <ServiceArea />
      <ClosingCta />
    </>
  );
}
