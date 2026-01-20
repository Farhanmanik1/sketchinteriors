import React from 'react';
import MainLayout from '../layouts/MainLayout';
import PortfolioSection from '../components/PortfolioSection';

const PortfolioPage = () => {
  return (
    <MainLayout>
      <div className="pt-12">
        <PortfolioSection />
      </div>
    </MainLayout>
  );
};

export default PortfolioPage;
