export const SITE_CONFIG = {
  brandName: "Crown Concrete Contractor Schertz",
  shortName: "Crown Concrete Schertz",
  domain: "https://concretecontractorschertz.site",
  phoneRaw: "+17262689261",
  phoneDisplay: "(726) 268-9261",
  phoneHref: "tel:+17262689261",
  notificationEmail: "Fndpros@gmail.com",
  city: "Schertz",
  state: "TX",
  zip: "78154",
  county: "Guadalupe, Bexar & Comal Counties",
  serviceHours: "Mon – Sat: 7:00 AM – 7:00 PM CST",
  mapShareUrl: "https://maps.app.goo.gl/bfzyeaHpCKkbcjPK8",
  mapCoordinates: {
    lat: 29.5675254,
    lng: -98.2442316,
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110995.7347!2d-98.3266329!3d29.5675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa8cf62fd2672bf9%3A0xc35b532663dc0b85!2sCrown%20Concrete%20Contractor%20Schertz!5e0!3m2!1sen!2sus!4v1733530000000!5m2!1sen!2sus",
  disclosure:
    "Crown Concrete Contractor Schertz is a local contractor matching service. We connect Schertz and Northeast San Antonio property owners by phone or online quote request with independent, local concrete contractors for free, no-obligation project estimates. All concrete work is performed by independent contractors.",
} as const;

export const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
] as const;
