export const SITE_CONFIG = {
  brandName: "Crown Concrete Contractor Schertz",
  shortName: "Crown Concrete Schertz",
  domain: "https://concretecontractorschertz.site",
  phoneRaw: "+17262689261",
  phoneDisplay: "(726) 268-9261",
  phoneHref: "tel:+17262689261",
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
    "https://maps.google.com/maps?q=29.5675254,-98.2442316+(Crown%20Concrete%20Contractor%20Schertz)&t=&z=13&ie=UTF8&iwloc=B&output=embed",
  disclosure:
    "Crown Concrete Contractor Schertz is a phone-only local contractor matching service. We connect Schertz and Northeast San Antonio property owners directly by phone with independent, local concrete contractors for free, no-obligation project consultations. All concrete work is performed by independent contractors.",
} as const;

export const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
] as const;
