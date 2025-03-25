const SEOScript = () => {
  const tomcatHostingSchema = () => {
    return {
      __html: `
     {
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Tomcat Hosting Plans in Nepal",
  "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
  "description": "Enjoy peak performance, scalability, and support for Java applications with Nest Nepal’s top-notch Tomcat Hosting solutions.",
  "brand": {
    "@type": "Brand",
    "name": "Nest Nepal"
  },
  "sku": "Tomcat Hosting",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "7860"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "4.7",
        "bestRating": "5"
      },
      "author": {
        "@type": "Organization",
        "name": "Nest Nepal"
      }
    }
  ],
  "offers": [
    {
      "@type": "Offer",
      "name": "2C / 4G Plan - Europe",
      "price": "1000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Europe"],
      "processorType": "Intel",
      "processorCount": 2,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "4C / 8G Plan - Europe",
      "price": "2000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Europe"],
      "processorType": "Intel",
      "processorCount": 4,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "8C / 16G Plan - Europe",
      "price": "4000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Europe"],
      "processorType": "Intel",
      "processorCount": 8,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "16C / 32G Plan - Europe",
      "price": "8000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Europe"],
      "processorType": "Intel",
      "processorCount": 16,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "2C / 4G Plan - Europe/US",
      "availability": "https://schema.org/OutOfStock",
      "areaServed": ["Europe", "US"],
      "processorType": "AMD",
      "processorCount": 2
    },
    {
      "@type": "Offer",
      "name": "4C / 8G Plan - Europe/US",
      "price": "4000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Europe", "US"],
      "processorType": "AMD",
      "processorCount": 4,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "8C / 16G Plan - Europe/US",
      "price": "8000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Europe", "US"],
      "processorType": "AMD",
      "processorCount": 8,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "16C / 32G Plan - Europe/US",
      "price": "16000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Europe", "US"],
      "processorType": "AMD",
      "processorCount": 16,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "2C / 4G Plan - Asia",
      "availability": "https://schema.org/OutOfStock",
      "areaServed": ["Asia"],
      "processorType": "AMD",
      "processorCount": 2
    },
    {
      "@type": "Offer",
      "name": "4C / 8G Plan - Asia",
      "price": "8000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Asia"],
      "processorType": "AMD",
      "processorCount": 4,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "8C / 16G Plan - Asia",
      "price": "16000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Asia"],
      "processorType": "AMD",
      "processorCount": 8,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "16C / 32G Plan - Asia",
      "price": "32000",
      "priceCurrency": "NPR",
      "availability": "https://schema.org/InStock",
      "areaServed": ["Asia"],
      "processorType": "AMD",
      "processorCount": 16,
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    }
  ]
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={tomcatHostingSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
