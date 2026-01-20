import React from 'react';
import MainLayout from '../layouts/MainLayout';
import ServicesSection from '../components/ServicesSection';
import ProcessSection from '../components/ProcessSection';

const ServicesPage = () => {
  return (
    <MainLayout>
      <div className="pt-12">
        <ServicesSection />
        <ProcessSection />
      </div>
    </MainLayout>
  );
};

export default ServicesPage;
