export const calculateSavings = (billingCycle, isActiveOffer = false) => {
  const savingsMap = {
    monthly: isActiveOffer ? "10% Savings" : "No Savings",
    annually: isActiveOffer ? "60% Savings" : "50% Savings",
    triennially: isActiveOffer ? "80% Savings" : "70% Savings",
  };
  
  return savingsMap[billingCycle] || "No Savings";
};

export const getBuyLink = (productSlug, billingCycle, refFrom) => {
  const baseUrl = `https://myaccount.nestwebhost.com/store/zoho-crm/${productSlug}`;
  const params = new URLSearchParams({
    billingcycle: billingCycle === "monthly" ? "monthly" : 
                  billingCycle === "annually" ? "annually" : "triennially"
  });
  
  if (refFrom) {
    params.append("promocode", refFrom.toUpperCase());
  }
  
  return `${baseUrl}?${params.toString()}`;
};

export const calculatePrice = (price, billingCycle, isActiveOffer = false) => {
  if (!price || isNaN(price)) return price;
  
  const priceNum = parseInt(price);
  
  if (isActiveOffer) {
    const discount = billingCycle === "monthly" ? 0.1 : 0.1; // 10% discount for active offer
    const discountedPrice = priceNum - (priceNum * discount);
    
    return parseInt(
      billingCycle === "monthly" ? discountedPrice :
      billingCycle === "annually" ? discountedPrice / 12 :
      discountedPrice / 36
    );
  }
  
  return parseInt(
    billingCycle === "monthly" ? priceNum :
    billingCycle === "annually" ? priceNum / 12 :
    priceNum / 36
  );
};

export const getOriginalPrice = (price, billingCycle) => {
  if (!price || isNaN(price)) return price;
  
  const priceNum = parseInt(price);
  
  return parseInt(
    billingCycle === "monthly" ? priceNum :
    billingCycle === "annually" ? priceNum / 12 :
    priceNum / 36
  );
};