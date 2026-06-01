"use client";

import FAQ from "@/components/reusables/FAQ";
import React from "react";
// Adjust this path to wherever your json file sits
import data from "@/data/microsoft-azure.json"; 

function FAQS() {
  // Extracting the FAQ items dynamically from the JSON
  const menuItem = data.faq_section.items;

  return <FAQ menuItem={menuItem} />;
}

export default FAQS;