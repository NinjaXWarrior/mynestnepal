"use client"

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Is Google Workspace compatible with my current email client?',
    answer:
      'Yes, Google Workspace is compatible with most modern email clients. You can use Gmail or configure other clients using IMAP/POP settings.',
  },
  {
    question: 'Can I transfer my current Google Workspace account to Nest Nepal?',
    answer:
      'Absolutely! You can transfer your existing Google Workspace account to Nest Nepal with minimal downtime.',
  },
  {
    question: 'Are there any fees for transferring a domain to Nest Nepal?',
    answer:
      'No, there are no additional fees for transferring your domain to Nest Nepal. Standard domain renewal charges may apply.',
  },
  {
    question: 'Are there any hidden charges for Nest Nepal Customers?',
    answer: 'No, we believe in transparent pricing. There are no hidden charges for our customers.',
  },
  {
    question: 'What all does Gsuite productivity suite include?',
    answer:
      'Google Workspace (formerly G Suite) includes Gmail, Drive, Docs, Sheets, Slides, Meet, Calendar, and more.',
  },
]



function FAQItem({ id, question, answer, open, onClick }) {
  return (
    <div className=" overflow-hidden ">
      <button
        className="w-full  py-4 flex items-center justify-between gap-4 focus:outline-none transition-colors duration-200"
        onClick={onClick}
        aria-expanded={open}
        aria-controls={id}
      >
        <span className="text-left cursor-pointer font-medium text-gray-900 text-base sm:text-lg">
          {question}
        </span>
        <ChevronDown
          className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-600 shrink-0 transform transition-transform duration-300 ${open ? 'rotate-180' : ''
            }`}
        />
      </button>
      <div
        id={id}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-40 opacity-100 py-2' : 'max-h-0 opacity-0 py-0'
          }`}
        aria-hidden={!open}
      >
        <div className=" pb-4 sm:px-0 text-gray-600 text-left text-base sm:text-lg">
          {answer}
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="py-10 px-4 sm:px-6 ">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-4xl text-gray-900 font-medium mb-10">
          Frequently Asked Questions
          <span className="text-google-blue"> (FAQs)</span>
        </h2>
        <div className="space-y-4 divide-y divide-[#D4DBE0]">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              id={`faq-content-${index}`}
              question={faq.question}
              answer={faq.answer}
              open={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
