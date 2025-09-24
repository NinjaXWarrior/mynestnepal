const SEOScript = () => {
  const homepageSchema = () => {
    return {
      __html: `
    {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://nestnepal.com/#organization",
      "name": "Nest Nepal | Web Hosting Nepal",
      "url": "https://nestnepal.com/",
      "logo": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sanepa Marga",
        "addressLocality": "Lalitpur",
        "addressRegion": "Bagmati",
        "postalCode": "44700",
        "addressCountry": "NP"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+977-981-511-1199",
        "contactType": "Customer Service"
      },
      "sameAs": [
        "https://www.facebook.com/nestnepalofficial",
        "https://twitter.com/nestnepal",
        "https://www.linkedin.com/company/nestnepalofficial/",
        "https://www.instagram.com/nestnepal"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Nest Nepal Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hosting in Nepal",
              "description": "Shared, Cloud, VPS, and Reseller hosting plans with local support and fast performance.",
              "areaServed": {
                "@type": "Country",
                "name": "Nepal"
              }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "WordPress Hosting Nepal",
              "description": "Managed WordPress hosting with cPanel, automatic updates, and SSD storage."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Domain Registration Nepal",
              "description": "Register .com, .np, and other domain names with free DNS and WHOIS privacy."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Google Workspace Reseller Nepal",
              "description": "Official Google Workspace (G Suite) partner in Nepal with setup, support, and billing in NPR."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Microsoft 365 Nepal",
              "description": "Buy Microsoft 365 Business and Office LTSC with local support and licensing."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "CRM Software Nepal",
              "description": "Zoho CRM and Bigin CRM solutions for businesses with automation and integration support."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Adobe Reseller Nepal",
              "description": "Buy Adobe Creative Cloud, Photoshop, and licenses for teams with local billing and support."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Zoom Reseller Nepal",
              "description": "Buy Zoom licenses, subscriptions, and plans in Nepal through authorized partnership."
            }
          }
        ]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://nestnepal.com/#website",
      "name": "Nest Nepal | Best Web Hosting in Nepal",
      "url": "https://nestnepal.com/",
      "publisher": {
        "@id": "https://nestnepal.com/#organization"
      }
    },
    {
      "@type": "Product",
      "@id": "https://nestnepal.com/#product",
      "name": "Hosting",
      "url": "https://nestnepal.com/web-hosting/",
      "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
      "description": "Best web hosting in Nepal - Nest Nepal",
      "sku": "nestnepal-hosting",
      "brand": {
        "@type": "Brand",
        "name": "Nest Nepal"
      },
      "review": {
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
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.7",
        "reviewCount": "7860",
        "bestRating": "5",
        "worstRating": "1"
      },
      "offers": [
        {
          "@type": "Offer",
          "url": "https://nestnepal.com/web-hosting/",
          "availability": "https://schema.org/InStock",
          "category": "WebHosting",
          "name": "Dashain & Tihar Hosting Offer",
          "description": "Celebrate Dashain & Tihar with exclusive 80% discount on all web hosting plans from Nest Nepal. Fast, secure & reliable hosting to power your business.",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "351",
            "priceCurrency": "NPR",
            "discount": "80",
            "discountCurrency": "PERCENT",
            "eligibleQuantity": {
              "@type": "QuantitativeValue",
              "value": 1
            },
            "validFrom": "2025-09-04",
            "validThrough": "2025-10-31"
          },
          "validUntil": "2025-10-31",
          "eligibleRegion": {
            "@type": "Country",
            "name": "Nepal"
          }
        }
      ]
    }
  ]
}
      `,
    };
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={homepageSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
