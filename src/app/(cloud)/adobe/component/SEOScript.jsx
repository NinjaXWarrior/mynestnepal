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
  "sku": "Adobe Products",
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
      "name": "Adobe Acrobat Standard For Teams",
      "description": "Create, edit, sign, and manage PDFs effortlessly across all devices.",
      "price": "29500",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe Premiere Pro For Teams",
      "description": "Industry-leading video editing software for film, TV, and web content.",
      "price": "77500",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe Photoshop For Teams",
      "description": "Powerful software for photo editing, digital art, and graphic design.",
      "price": "77500",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe Illustrator For Teams",
      "description": "Vector graphics software for creating logos, icons, and detailed illustrations.",
      "price": "77500",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe InDesign For Teams",
      "description": "Industry-standard layout and page design software for print and digital media.",
      "price": "77500",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe Acrobat Pro For Teams",
      "description": "Create, edit, sign, and manage PDFs effortlessly across all devices.",
      "price": "47500",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe Premiere Pro - Pro For Teams",
      "description": "Industry-leading video editing software for film, TV, and web content.",
      "price": "90000",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe Photoshop Pro For Teams",
      "description": "Powerful software for photo editing, digital art, and graphic design.",
      "price": "90000",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe Illustrator Pro For Teams",
      "description": "Vector graphics software for creating logos, icons, and detailed illustrations.",
      "price": "90000",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Offer",
      "name": "Adobe InDesign Pro For Teams",
      "description": "Industry-standard layout and page design software for print and digital media.",
      "price": "90000",
      "priceCurrency": "NPR",
      "url": "https://nestnepal.com/adobe/",
      "eligibleDuration": {
        "@type": "QuantitativeValue",
        "value": 1,
        "unitCode": "ANN"
      }
    },
    {
      "@type": "Product",
      "name": "Creative Cloud All Apps For Teams",
      "image": "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/ea7085ec-6936-4b54-5dea-b2139c6a7000/public",
      "description": "Full access to Adobe's creative apps, including Photoshop, Illustrator, and more.",
      "brand": {
        "@type": "Brand",
        "name": "Adobe"
      },
      "offers": {
        "@type": "Offer",
        "price": "185000",
        "priceCurrency": "NPR",
        "url": "https://nestnepal.com/adobe/",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "value": 1,
          "unitCode": "ANN"
        }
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
      dangerouslySetInnerHTML={adobeSchema()}
      key="product-jsonld"
    />
  );
};

export default SEOScript;
