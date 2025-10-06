const menuItem = [
  {
    question:
      "Why should I pay for Google Workspace when Google offers a similar suite      for free?",
    answer: `The paid Google Workspace Account allows you to access your favorite      Google Apps such as Gmail, Drive, Docs etc. for your business linked to      your own domain name and includes premium services that are not part of      the free account such as: custom email addresses, twice the storage of      free Gmail, enhanced security features and full administration rights with      access to all the user accounts. \
  
  
  You also get unlimited group email      addresses, 99.9% guaranteed uptime, zero ads, 24/7 phone and email      support, Google Workspace Sync for Microsoft Outlook, and more.`,
  },
  {
    question: "Is Google Workspace compatible with my current email client?",
    answer:
      "Yes it is compatible. Depending on the client, you can use either the IMAP      or POP mail protocol. You can use Google Workspace Sync if you are      switching from Microsoft Exchange or some other Outlook service.",
  },
  {
    question:
      "How do I transfer my current free @gmail.com id to @mycompanyname.com?",
    answer:
      "Once you purchase your Google Workspace account (google business email),      you will get access to email transfer solutions. Tools are available for      migration from Microsoft Exchange, Lotus Notes, IMAP servers and other      Google accounts.",
  },
  {
    question:
      "Can I transfer my current Google Workspace account to Nest Nepal?",
    answer:
      "Yes, you will be able to transfer your existing Google Workspace account      to Nest Nepal. Unlike Domains, However, any existing tenure with the other      provider, if any, will not be moved to us.",
  },
  {
    question: "Are there any hidden charges for Nest Nepal Customers?",
    answer:
      "Since We are a VAT registered company, We only charge 13% VAT as an extra      amount. Beside these, There are no Hidden or Extra Costs. That’s why we’re      called as Best Web Hosting Company in Nepal.",
  },
  {
    question: "What all does Gsuite productivity suite include?",
    answer:
      "Your Google Workspace account comes with Gmail for Work, Google Calendar,      Google Chats and Meet, Google Drive, Google Sheets, Google Docs, Google      Sites and more. On top of that it directly integrates with your mobile      device. You do not need to worry about security or leaks as the experts at      Google manage and update everything for you on the Gsuite Productivity      Suite.",
  },
];

import FAQ from "@/components/reusables/FAQ";

function FAQS() {
  return <FAQ menuItem={menuItem} />;
}

export default FAQS;
