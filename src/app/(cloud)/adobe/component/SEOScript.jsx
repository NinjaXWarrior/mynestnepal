const SEOScript = () => {
  const adobeSchema = () => {
    return {
      __html: `
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Adobe Products in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Explore Adobe's industry-leading software with flexible pricing plans for teams.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "adobe-products-nepal",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "review": {
    "@type": "Review",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "4.7",
      "bestRating": "5"
    },
    "author": {
      "@type": "Person",
      "name": "Verified Customer"
    }
  },
  "offers": [
    {
      "@type": "Offer",
      "name": "Adobe Acrobat Standard For Teams",
      "description": "Create, edit, sign, and manage PDFs effortlessly across all devices.",
      "price": "29500",
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": "https://nestnepal.com/adobe/"
    },
    {
      "@type": "Offer",
      "name": "Adobe Premiere Pro For Teams",
      "description": "Industry-leading video editing software for film, TV, and web content.",
      "price": "77500",
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": "https://nestnepal.com/adobe/"
    },
    {
      "@type": "Offer",
      "name": "Adobe Photoshop For Teams",
      "description": "Powerful software for photo editing, digital art, and graphic design.",
      "price": "77500",
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": "https://nestnepal.com/adobe/"
    },
    {
      "@type": "Offer",
      "name": "Adobe Illustrator For Teams",
      "description": "Vector graphics software for creating logos, icons, and detailed illustrations.",
      "price": "77500",
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": "https://nestnepal.com/adobe/"
    },
    {
      "@type": "Offer",
      "name": "Adobe InDesign For Teams",
      "description": "Industry-standard layout and page design software for print and digital media.",
      "price": "77500",
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": "https://nestnepal.com/adobe/"
    },
    {
      "@type": "Offer",
      "name": "Adobe Acrobat Pro For Teams",
      "description": "Create, edit, sign, and manage PDFs effortlessly across all devices.",
      "price": "47500",
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": "https://nestnepal.com/adobe/"
    },
    {
      "@type": "Offer",
      "name": "Adobe Premiere Pro - Pro For Teams",
      "description": "Industry-leading video editing software for film, TV, and web content.",
      "price": "90000",
      "priceCurrency": "NPR",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": "https://nestnepal.com/adobe/"
    }
  ],
  "seller": {
    "@type": "Organization",
    "name": "Nest Nepal",
    "url": "https://www.nestnepal.com",
    "sameAs": [
      "https://www.facebook.com/nestnepal",
       "https://www.linkedin.com/company/nestnepal"
    ],
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 14,
      "returnMethod": "https://schema.org/ReturnByMail",
      "applicableCountry": "NP",
      "returnFees": "https://schema.org/FreeReturn"
    }
  }
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={adobeSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
