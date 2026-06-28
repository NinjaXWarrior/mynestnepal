import DomainSecureSection from "./DomainSecureSection";

const SecureSection = () => {
  const features = [
    {
      title: "Select a domain name matching your official legal card.",
    },
    {
      title:
        "Enter active primary and secondary nameserver addresses.",
    },
    {
      title:
        "Upload scans of your required identity documents and letter.",
    },
    {
      title:
        "Submit your request and wait for official team approval.",
    },
  ];
  const features2 = [
    {
      title:
        "Enter your exact website URL into your chosen tool.",
    },
    {
      title:
        "Check your Domain Authority on Moz or Semrush.",
    },
    {
      title:
        "Review your specific Domain Rating scores using Ahrefs.",
    },
    {
      title:
        "Compare your metric trends against competitor sites.",
    },
  ];

  return (
    <div className="container flex flex-col gap-16 lg:gap-20 my-16 lg:my-20">
      <DomainSecureSection
        reverse=" flex-col lg:flex-row-reverse"
        title={"How to Register a .np Domain for Free in Nepal?"}
        content1={
          "Registering a local .np domain in Nepal is completely free of charge and helps establish a strong local online presence. Mercantile Communications is the sole provider of all free .np domain names in Nepal. The registration process is straightforward and open to individuals and businesses, simply pick an exact name and upload your documents."}
          content2={"Checking your Domain metrics is a simple step to find your ranking potential on search engine result pages. By using trusted online platforms like Ahrefs, Semrush, or Moz, you can instantly evaluate your specific Domain Authority or Domain Rating score, analyze backlink profiles, and track competitive digital growth across Nepal."}
        link="#"
        list={features}
        image={"/revamp/domains/Background.webp"}
        linkShow={false}
        btnShow={true}
        btn_link={
          "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"}
        btnText="Learn More"
      />
      <DomainSecureSection
        reverse={false}
        title={"How to Check Domain Authority?"}
        content={
          "Checking your Domain metrics is a simple step to find your ranking potential on search engine result pages. By using trusted online platforms like Ahrefs, Semrush, or Moz, you can instantly evaluate your specific Domain Authority or Domain Rating score, analyze backlink profiles, and track competitive digital growth across Nepal."}
        link="#"
        list={features2}
        image={"/revamp/domains/Background.webp"}
        linkShow={false}
        btnShow={true}
        btn_link={
          "https://myaccount.nestwebhost.com/cart.php?a=add&domain=register"}
        btnText="Buy a Domain"
      />
    </div>
  );
};

export default SecureSection;
