import { businessAddressLines, businessFacebookUrl, businessInstagramUrl } from "@/data/business";
import type { Metadata } from "next";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { GallerySectionProps } from "@/components/GallerySection/GallerySection";
import type { ServicesSectionProps } from "@/components/ServicesSection/ServicesSection.types";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";

export const galleryPageData = {
  "metadata": {
    "title": "Gallery | A2Z MOT Testing",
    "description": "Explore our gallery of MOT inspections, vehicle servicing, diagnostics and repairs at A2Z MOT Testing in Bishop’s Stortford."
  },
  "hero": {
    "variant": "centered",
    "eyebrow": "A2Z MOT Testing – Gallery",
    "title": "Our Gallery",
    "description": "Take a closer look at vehicle inspections, servicing and repairs, and explore the automotive services available at A2Z MOT Testing in Bishop’s Stortford."
  },
  "gallery": {
    "eyebrow": "Inside Our Garage",
    "title": "A Closer Look at A2Z MOT Testing",
    "items": [
      {
        "title": "Workshop & Vehicle Care",
        "image": {
          "src": "/images/workshop/bright-vehicle-repair-bay.webp",
          "alt": "Bright workshop with a vehicle raised on a lift"
        }
      },
      {
        "title": "MOT Inspections",
        "image": {
          "src": "/images/mot/technician-underbody-work-light.webp",
          "alt": "Technician examining the underside of a raised vehicle"
        }
      },
      {
        "title": "Classic Car Repairs",
        "image": {
          "src": "/images/gallery/blue-classic-car-repair.jpg",
          "alt": "Technician working on a blue classic car"
        }
      },
      {
        "title": "Full Vehicle Servicing",
        "image": {
          "src": "/images/services/full-service-engine-maintenance.webp",
          "alt": "Mechanic servicing a car with the bonnet open"
        }
      },
      {
        "title": "Computer Diagnostics",
        "image": {
          "src": "/images/services/vehicle-diagnostic-tablet.webp",
          "alt": "Diagnostic tablet connected to a car"
        }
      },
      {
        "title": "Brake Components",
        "image": {
          "src": "/images/services/brake-disc-and-caliper.webp",
          "alt": "Exposed brake disc and caliper with the wheel removed"
        }
      },
      {
        "title": "Wheels & Workshop Equipment",
        "image": {
          "src": "/images/workshop/tyres-and-tool-cabinets.webp",
          "alt": "Tyres, wheels and tool cabinets in a workshop"
        }
      },
      {
        "title": "Air Conditioning Servicing",
        "image": {
          "src": "/images/gallery/mercedes-air-conditioning-service.jpg",
          "alt": "Air conditioning service machine connected to a Mercedes-Benz"
        }
      }
    ]
  },
  "services": {
    "eyebrow": "What We Offer",
    "title": "Our Garage Services",
    "description": "From essential MOT inspections to everyday vehicle maintenance, explore our automotive services.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "MOT Testing",
        "description": "Professional vehicle inspections to assess roadworthiness.",
        "image": {
          "src": "/images/services/mot-underbody-inspection.webp",
          "alt": "Technician inspecting the underside of a raised vehicle"
        },
        "href": "/mot-test-center"
      },
      {
        "title": "Interim Service",
        "description": "Routine vehicle maintenance to help maintain performance and reliability.",
        "image": {
          "src": "/images/services/interim-service-oil-dipstick.webp",
          "alt": "Mechanic checking the oil dipstick in a car engine"
        },
        "href": "/services/interim-service"
      },
      {
        "title": "Full Service",
        "description": "Mechanical repair and maintenance for everyday vehicle needs.",
        "image": {
          "src": "/images/services/full-service-engine-maintenance.webp",
          "alt": "Mechanic servicing a vehicle with the bonnet open"
        },
        "href": "/services/full-service"
      },
      {
        "title": "Engine Diagnostics",
        "description": "Vehicle fault identification and diagnostic checks.",
        "image": {
          "src": "/images/services/engine-diagnostic-inspection.webp",
          "alt": "Technician checking components in a car engine bay"
        },
        "href": "/services/engine-diagnostics"
      },
      {
        "title": "Engine Oil Change",
        "description": "Engine oil and filter changes to help keep your engine running smoothly.",
        "image": {
          "src": "/images/services/engine-oil-refill.webp",
          "alt": "Fresh engine oil being poured into a vehicle"
        },
        "href": "/services/engine-oil-change"
      },
      {
        "title": "Clutch/Gearbox",
        "description": "Clutch and gearbox repairs for smooth, reliable gear changes.",
        "image": {
          "src": "/images/services/gearbox-gears.webp",
          "alt": "Close-up of metal gears inside a gearbox"
        },
        "href": "/services/clutch-gearbox"
      }
    ],
    "action": {
      "label": "View all services",
      "href": "/services"
    }
  },
  "bookingCta": {
    "variant": "centered",
    "headingLevel": "h2",
    "title": "Keep Your Vehicle Roadworthy with A2Z",
    "description": "Arrange your MOT appointment today and let our team help you with your vehicle inspection.",
    "background": {
      "src": "/images/workshop/suv-on-inspection-lift.png",
      "alt": "Mechanic working on a vehicle in a workshop",
      "position": "center"
    },
    "actions": [
      {
        "label": "Book an MOT",
        "href": "/contact-us",
        "icon": "calendar",
        "variant": "primary"
      },
      {
        "label": "Call Now",
        "href": "tel:01279757777",
        "icon": "phone",
        "variant": "secondary"
      }
    ]
  },
  "navbar": {
    "logo": {
      "src": "/images/brand/a2z-mot-logo.png",
      "alt": "A2Z MOT Testing",
      "href": "/",
      "width": 60,
      "height": 62
    },
    "links": [
      {
        "label": "Home",
        "href": "/"
      },
      {
        "label": "MOT Test Center",
        "href": "/mot-test-center"
      },
      {
        "label": "Services",
        "href": "/services"
      },
      {
        "label": "About Us",
        "href": "/about-us"
      },
      {
        "label": "Gallery",
        "href": "/gallery"
      },
      {
        "label": "Reviews",
        "href": "/reviews"
      },
      {
        "label": "Fleet Services",
        "href": "/fleet-services"
      }
    ],
    "contact": {
      "label": "Contact Us",
      "href": "/contact-us"
    },
    "navigationLabel": "Main navigation",
    "menuLabels": {
      "open": "Open navigation",
      "close": "Close navigation"
    },
    "activeHref": "/gallery"
  },
  "footer": {
    "brand": {
      "name": "A2Z MOT TESTING",
      "description": "Independent MOT testing, car servicing, diagnostics, and vehicle care in Bishop's Stortford.",
      "logo": {
        "src": "/images/brand/a2z-mot-logo.png",
        "alt": "A2Z MOT Testing",
        "href": "/",
        "width": 60,
        "height": 62
      },
      "socials": [
        {
          "label": "Facebook",
          "icon": "facebook",
          "href": businessFacebookUrl
        },
        {
          "label": "Instagram",
          "icon": "instagram",
          "href": businessInstagramUrl
        }
      ]
    },
    "linkGroups": [
      {
        "title": "Quick Links",
        "links": [
          {
            "label": "Home",
            "href": "/"
          },
          {
            "label": "MOT Tests",
            "href": "/mot-test-center"
          },
          {
            "label": "Services",
            "href": "/services"
          },
          {
            "label": "About Us",
            "href": "/about-us"
          },
          {
            "label": "Gallery",
            "href": "/gallery"
          },
          {
            "label": "Reviews",
            "href": "/reviews"
          }
        ]
      },
      {
        "title": "Our Services",
        "links": [
          {
            "label": "MOT Testing",
            "href": "/mot-test-center"
          },
          {
            "label": "Car Servicing",
            "href": "/services#garage-services"
          },
          {
            "label": "Vehicle Repairs",
            "href": "/services#garage-services"
          },
          {
            "label": "Engine Diagnostics",
            "href": "/services#garage-services"
          },
          {
            "label": "Tyres & Wheel Balancing",
            "href": "/services#garage-services"
          },
          {
            "label": "Fleet Services",
            "href": "/fleet-services"
          }
        ]
      }
    ],
    "contact": {
      "title": "Contact Information",
      "address": businessAddressLines,
      "phones": [
        {
          "label": "0127-975-777-7",
          "href": "tel:01279757777"
        },
        {
          "label": "0777-077-626-4",
          "href": "tel:07770776264"
        }
      ],
      "email": {
        "label": "a2zmottesting@gmail.com",
        "href": "mailto:a2zmottesting@gmail.com"
      },
      "hours": [
        {
          "days": "Mon - Friday",
          "time": "08am - 06pm"
        },
        {
          "days": "Saturday",
          "time": "08am - 02pm"
        },
        {
          "days": "Sunday",
          "time": "Closed"
        }
      ]
    },
    "copyright": "© 2026 A2Z MOT Testing. All rights reserved. Developed by - 4xcode.",
    "legalLinks": [
      {
        "label": "Privacy Policy",
        "href": "/privacy-policy"
      },
      {
        "label": "Terms & Conditions",
        "href": "/terms-and-conditions"
      }
    ]
  }
} satisfies {
  metadata: Metadata;
  hero: HeroProps;
  gallery: GallerySectionProps;
  services: ServicesSectionProps;
  bookingCta: HeroProps;
  navbar: NavbarProps;
  footer: FooterProps;
};
