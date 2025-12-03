import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Hero from '../components/Hero';
import LatestCollection from '../components/LatestCollection';
import BestSeller from '../components/BestSeller';
import OurPolicy from '../components/OurPolicy';
import NewsletterBox from '../components/NewsletterBox';

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500,          // slow, premium animation duration
      easing: 'ease-out-cubic',
      once: false,             // <-- animation triggers on every scroll (up & down)
      offset: 100,             // start animation after 100px scroll
    });

    // Refresh AOS to ensure it works properly (useful if content changes dynamically)
    AOS.refresh();
  }, []);

  return (
    <div>
      <div data-aos="fade-up" data-aos-delay="100">
        <Hero />
      </div>

      <div data-aos="fade-right" data-aos-delay="200">
        <LatestCollection />
      </div>

      <div data-aos="fade-left" data-aos-delay="300">
        <BestSeller />
      </div>

      <div data-aos="zoom-in" data-aos-delay="400">
        <OurPolicy />
      </div>

      <div data-aos="fade-up" data-aos-delay="500">
        <NewsletterBox />
      </div>
    </div>
  );
};

export default Home;
