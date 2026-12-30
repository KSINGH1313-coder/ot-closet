export const siteConfig = {
  brandName: 'OT Closet',
  tagline: 'Curated Care for Mind & Body',
  therapistName: 'Harmanpreet Kaur Walia',
  qualification: 'BOT (Neuropsychiatric Rehabilitation) · Amity University, Noida',
  cityAndModel: 'New Delhi · Home Visits & Online (On-Site Soon)',
  availability: 'Flexible Scheduling · By Prior Confirmation',
  contact: {
    phoneDisplay: '+91 99116 05989',
    phoneRaw: '919911605989',
    whatsappNumber: '919911605989',
    email: 'otcloset1905@gmail.com',
    instagramHandle: '@_ot.closet',
    instagramUrl: 'https://www.instagram.com/_ot.closet/',
  },
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Paediatric OT', path: '/paediatric-ot' },
    { label: 'Adult Rehab', path: '/adult-rehabilitation' },
    { label: 'FAQs', path: '/faqs' },
  ],
};

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}