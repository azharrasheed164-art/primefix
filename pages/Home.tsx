import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import HowWeWork from '../components/HowWeWork';
import ReadyToStart from '../components/ReadyToStart';
import TransformCTA from '../components/TransformCTA';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <HowWeWork />
      <ReadyToStart />
      <TransformCTA />
    </>
  );
};

export default Home;