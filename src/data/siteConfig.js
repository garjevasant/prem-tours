export const SITE_CONFIG = {
  brandName: "Prem Tours & Travels",
  tagline: "Your Journey, Our Responsibility.",
  location: "Pune, Maharashtra, India",
  whatsappNumber: "919850101772",
  primaryPhone: "+919850101772",
  primaryPhoneDisplay: "+91 98501 01772",
  secondaryPhone: "+919665775421",
  secondaryPhoneDisplay: "+91 96657 75421",
  email: "popat.jaybhay1994@gmail.com",
  address:
    "Jyoti Complex, Flat 102, Opp. Garava Hotel, Avhalwadi Road, Wagholi, Pune 412207",
  proprietor: "Popat Baban Jaybhaye",
  udyamNumber: "UDYAM-MH-26-1285666",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Jyoti%20Complex%2C%20Avhalwadi%20Road%2C%20Wagholi%2C%20Pune%20412207&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jyoti%20Complex%2C%20Avhalwadi%20Road%2C%20Wagholi%2C%20Pune%20412207",
  heroImage:
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=85&fm=webp",
  whyImage:
    "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85&fm=webp",
  socialLinks: [
    { label: "WhatsApp", href: "https://wa.me/919850101772" },
    {
      label: "Google Maps",
      href: "https://www.google.com/maps/search/?api=1&query=Jyoti%20Complex%2C%20Avhalwadi%20Road%2C%20Wagholi%2C%20Pune%20412207",
    },
    { label: "Email", href: "mailto:popat.jaybhay1994@gmail.com" },
  ],
};

export function buildWhatsAppUrl(message, number = SITE_CONFIG.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
