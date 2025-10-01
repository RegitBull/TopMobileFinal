export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Top Mobile GmbH",
  "url": "https://top-mobile.eu",
  "logo": "https://top-mobile.eu/logo.png",
  "description": "Individuelle Mobilfunk- & Internetlösungen für Privat & Unternehmen in München – seit über 25 Jahren.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Innere Wiener Straße 54",
    "addressLocality": "München",
    "addressRegion": "Bayern",
    "postalCode": "81667",
    "addressCountry": "DE"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+49-89-44429184",
    "contactType": "customer service",
    "areaServed": "DE",
    "availableLanguage": ["German"]
  },
  "sameAs": [
    "https://g.page/r/CSSS-fJlPfc9EBM/review"
  ]
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Top Mobile GmbH",
  "image": "https://top-mobile.eu/shop.jpg",
  "@id": "https://top-mobile.eu",
  "url": "https://top-mobile.eu",
  "telephone": "+49-89-44429184",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Innere Wiener Straße 54",
    "addressLocality": "München",
    "addressRegion": "Bayern",
    "postalCode": "81667",
    "addressCountry": "DE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 48.13293,
    "longitude": 11.59145
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "10:00",
      "closes": "18:00"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "156"
  }
};

export const breadcrumbSchema = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.item
  }))
});
