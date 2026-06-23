import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ProductCatalog from './components/ProductCatalog';
import WhyChooseUs from './components/WhyChooseUs';
import FranchiseNetwork from './components/FranchiseNetwork';
import Opportunity from './components/Opportunity';
import InquiryForm from './components/InquiryForm';
import AboutUs from './components/AboutUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Product } from './types';

export default function App() {
  const [selectedBusinessType, setSelectedBusinessType] = useState<string>("");
  const [selectedMessage, setSelectedMessage] = useState<string>("");

  // SEO: Dynamic Document Title and Structured JSON-LD Data Injection once on mount
  useEffect(() => {
    document.title = "Enginefisher | Premium 2-Wheeler Genuine Spare Parts & B2B Franchise India";
    
    // Ensure standard indexable status
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'index, follow');
    }

    // Inject structured schema microdata (JSON-LD) for rich search snippet indexing
    const schemaId = 'enginefisher-jsonld-schema';
    let existingSchema = document.getElementById(schemaId);
    if (existingSchema) {
      existingSchema.remove();
    }

    const script = document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    
    const structuredDataObj = {
      "@context": "https://schema.org",
      "@type": "AutomotiveBusiness",
      "name": "Enginefisher Genuine Spares Co.",
      "alternateName": "Enginefisher India",
      "url": "https://enginefisher.com",
      "logo": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=200&h=200",
      "image": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1200&h=630",
      "description": "Premier B2B Automotive Spare Parts Distributor Specializing in Genuine 2-Wheeler Components, Cylinder Piston Kits, Chain Sprockets, and Franchise Opportunities in India.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Saddar Bazar General Depot",
        "addressLocality": "Delhi",
        "addressRegion": "DL",
        "postalCode": "110006",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "28.6629",
        "longitude": "77.2100"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "09:00",
        "closes": "19:00"
      },
      "priceRange": "₹₹",
      "telephone": "+91-Delhi-HQ",
      "hasMap": "https://maps.google.com/?q=Delhi+Saddar+Bazar"
    };

    script.innerHTML = JSON.stringify(structuredDataObj);
    document.head.appendChild(script);

    return () => {
      const addedScript = document.getElementById(schemaId);
      if (addedScript) {
        addedScript.remove();
      }
    };
  }, []);

  // Centralised scrolling controller
  const scrollToForm = () => {
    const targetElement = document.getElementById('inquiry-form-section');
    if (targetElement) {
      const headerOffset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // When clicking header partner / became premium dealer
  const handlePartnerTrigger = (businessType: string = "Dealer") => {
    setSelectedBusinessType(businessType);
    setSelectedMessage(`Hi Enginefisher Onboarders, we are interested in exploring opportunities as an authorized ${businessType} in our territory. Please provide the trade catalogs and dealership criteria guide.`);
    scrollToForm();
  };

  // When clicking "partner with this regional city hub"
  const handleFranchiseTrigger = (locationName?: string) => {
    setSelectedBusinessType("Franchise Partner");
    if (locationName) {
      setSelectedMessage(`Hello, we want to inquire about secondary territorial distribution logistics under the ${locationName} Franchise Hub network. Inform us on the stock criteria.`);
    } else {
      setSelectedMessage(`Hi, requesting expansion prospectus and financial criteria sheets for establishing a new Regional Hub for Enginefisher.`);
    }
    scrollToForm();
  };

  // When clicking wholesale inquiry directly on a spare part card
  const handleInquireStockTrigger = (product: Product) => {
    setSelectedBusinessType("Dealer");
    setSelectedMessage(`Hi Enginefisher Sales, we would like to discuss bulk pricing index and dispatch availability for key item [${product.name}] (Part: ${product.partNumber}) to support our regional customer base.`);
    scrollToForm();
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-brand-accent selection:text-white">
      
      {/* 1. Header Navigation Bar */}
      <Header onPartnerClick={handlePartnerTrigger} />

      {/* 2. Hero Section */}
      <Hero
        onBecomeDealerClick={() => handlePartnerTrigger("Dealer")}
        onContactClick={() => {
          const target = document.getElementById('contact');
          if (target) {
            window.scrollTo({
              top: target.offsetTop - 90,
              behavior: 'smooth'
            });
          }
        }}
      />

      {/* 3. Statistics Section */}
      <Stats />

      {/* 4. Why Choose Enginefisher Section */}
      <WhyChooseUs />

      {/* 5. Product Showcasing Section */}
      <ProductCatalog onInquireStock={handleInquireStockTrigger} />

      {/* 6. Our Growing Franchise Network */}
      <FranchiseNetwork onApplyClick={handleFranchiseTrigger} />

      {/* 7. Partnering & Business Opportunities benefits */}
      <Opportunity onApplyClick={() => handlePartnerTrigger("Distributor")} />

      {/* 8. Secure Lead Generation Form Interface */}
      <InquiryForm
        initialBusinessType={selectedBusinessType}
        initialMessage={selectedMessage}
      />

      {/* 9. Historical Narrative / About Us */}
      <AboutUs />

      {/* 10. Partner Testimonials Feedback */}
      <Testimonials />

      {/* 11. FAQ Accordions */}
      <FAQ onFormScrollTarget={scrollToForm} />

      {/* 12. Location Coordinates details & Custom map */}
      <Contact />

      {/* 13. Deep Footer Footer block */}
      <Footer />

    </div>
  );
}
