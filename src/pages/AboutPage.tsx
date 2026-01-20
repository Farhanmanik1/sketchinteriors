import React from 'react';
import MainLayout from '../layouts/MainLayout';
import AboutSection from '../components/AboutSection';

const AboutPage = () => {
  return (
    <MainLayout>
      <div className="pt-12">
        <AboutSection />
      </div>
    </MainLayout>
  );
};

export default AboutPage;
