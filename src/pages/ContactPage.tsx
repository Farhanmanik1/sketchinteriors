import React from 'react';
import MainLayout from '../layouts/MainLayout';
import ContactSection from '../components/ContactSection';

const ContactPage = () => {
  return (
    <MainLayout>
      <div className="pt-12">
        <ContactSection />
      </div>
    </MainLayout>
  );
};

export default ContactPage;
