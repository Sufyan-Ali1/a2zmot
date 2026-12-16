import { businessAddressLines } from "@/data/business";
import type { FooterProps } from "@/components/Footer/Footer.types";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { FeatureMarqueeProps } from "@/components/FeatureMarquee/FeatureMarquee.types";
import type { ImageTextSectionProps } from "@/components/ImageTextSection/ImageTextSection.types";
import type { ServicesSectionProps } from "@/components/ServicesSection/ServicesSection.types";
import type { WhyChooseSectionProps } from "@/components/WhyChooseSection/WhyChooseSection";
import type { GallerySectionProps } from "@/components/GallerySection/GallerySection";
import type { FleetSectionProps } from "@/components/FleetSection/FleetSection";
import type { ReviewsSectionProps } from "@/components/ReviewsSection/ReviewsSection";
import type { ProcessSectionProps } from "@/components/ProcessSection/ProcessSection";
import type { FaqSectionProps } from "@/components/FaqSection/FaqSection.types";

export const homeData = {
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
          "icon": "facebook"
        },
        {
          "label": "Website",
          "icon": "globe"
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
    "activeHref": "/"
  },
  "hero": {
    "eyebrow": "Independent MOT & Vehicle Care Centre",
    "title": [
      "Reliable MOT Testing",
      "& Vehicle Care in",
      "Bishop's Stortford"
    ],
    "description": "Keep your vehicle safe and roadworthy with professional MOT testing, vehicle servicing and repairs. Trust our team for reliable automotive care.",
    "background": {
      "src": "/images/workshop/suv-on-inspection-lift.png",
      "alt": "Mechanic working on a vehicle in a workshop",
      "position": "center"
    },
    "preloadImage": true,
    "actions": [
      {
        "label": "Book an MOT Appointment",
        "href": "/contact-us#contact-form",
        "icon": "calendar",
        "variant": "primary"
      },
      {
        "label": "Call Now",
        "href": "tel:01279757777",
        "icon": "phone",
        "variant": "secondary"
      }
    ],
    "features": [
      "Professional MOT Testing",
      "Experienced Technicians",
      "Customer-Focused Service"
    ]
  },
  "featureMarquee": {
    "label": "Why choose A2Z MOT",
    "duration": 35,
    "controls": {
      "pause": "Pause highlights",
      "resume": "Resume highlights"
    },
    "items": [
      {
        "title": "MOT Testing Expertise",
        "description": "Thorough roadworthiness checks",
        "icon": "inspection"
      },
      {
        "title": "Experienced Technicians",
        "description": "Dedicated automotive specialists",
        "icon": "technician"
      },
      {
        "title": "Professional Equipment",
        "description": "Modern inspection & diagnostics",
        "icon": "equipment"
      },
      {
        "title": "Customer Satisfaction",
        "description": "Clear, straightforward advice",
        "icon": "thumbs-up"
      }
    ]
  },
  "about": {
    "eyebrow": "About A2Z MOT Testing",
    "title": "Your Local MOT Testing & Vehicle Care Specialists",
    "paragraphs": [
      "At A2Z MOT Testing, we help motorists keep their vehicles safe, reliable and roadworthy. From MOT inspections to routine maintenance and vehicle repairs, we aim to deliver professional service with a customer-first approach."
    ],
    "image": {
      "src": "/images/workshop/mechanic-engine-inspection.png",
      "alt": "A technician inspecting an engine in the workshop",
      "width": 666,
      "height": 500
    },
    "action": {
      "label": "Discover More About Us",
      "href": "/about-us"
    },
    "imageSide": "left",
    "background": "blue",
    "showImageAccent": true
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
      "href": "/services",
      "align": "center"
    }
  },
  "bookingCta": {
    "variant": "banner",
    "headingLevel": "h2",
    "title": "Is Your MOT Due?",
    "description": "Book your MOT test with A2Z MOT Testing and keep your vehicle roadworthy.",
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
  "whyChoose": {
    "eyebrow": "Why Choose A2Z",
    "title": "Professional Care for Your Vehicle",
    "image": {
      "src": "/images/workshop/vehicle-service-bays.jpg",
      "alt": "Vehicles in a bright workshop equipped for professional servicing and repairs"
    },
    "items": [
      {
        "title": "Professional Approach",
        "description": "Focused on reliable automotive service.",
        "icon": "shield"
      },
      {
        "title": "Experienced Team",
        "description": "Technicians dedicated to vehicle care.",
        "icon": "team"
      },
      {
        "title": "Modern Equipment",
        "description": "Professional tools for vehicle inspections and diagnostics.",
        "icon": "equipment"
      },
      {
        "title": "Customer-Focused Service",
        "description": "A straightforward and helpful customer experience.",
        "icon": "support"
      }
    ]
  },
  "gallery": {
    "eyebrow": "Inside Our Garage",
    "title": "A Closer Look at A2Z MOT Testing",
    "action": {
      "label": "View More Gallery",
      "href": "/gallery"
    },
    "items": [
      {
        "title": "MOT Inspection Ramps",
        "image": {
          "src": "/images/gallery/classic-mercedes-inspection-ramp.jpg",
          "alt": "Classic Mercedes-Benz on an inspection ramp in the workshop"
        }
      },
      {
        "title": "Vehicle Inspections",
        "image": {
          "src": "/images/gallery/blue-mustang-inspection-ramp.jpg",
          "alt": "Blue Ford Mustang on a vehicle inspection ramp"
        }
      },
      {
        "title": "Servicing & Maintenance",
        "image": {
          "src": "/images/gallery/blue-classic-car-repair.jpg",
          "alt": "Technician working on a blue classic car in the workshop"
        }
      },
      {
        "title": "Classic & Prestige Vehicles",
        "image": {
          "src": "/images/gallery/bentley-workshop-inspection.jpg",
          "alt": "Bentley positioned on workshop inspection rollers"
        }
      },
      {
        "title": "Air Conditioning Servicing",
        "image": {
          "src": "/images/gallery/mercedes-air-conditioning-service.jpg",
          "alt": "Air conditioning service equipment connected to a Mercedes-Benz"
        }
      }
    ]
  },
  "fleet": {
    "eyebrow": "Business & Fleet Support",
    "title": "Reliable MOT & Maintenance Support for Your Fleet",
    "image": {
      "src": "/images/vehicles/commercial-vans-row.jpg",
      "alt": "Rows of white commercial vehicles parked together in a fleet yard"
    },
    "description": "Keep your business vehicles maintained and roadworthy with A2Z MOT Testing. Get in touch to discuss your fleet servicing and MOT requirements.",
    "action": {
      "label": "Explore Fleet Services",
      "href": "/fleet-services"
    },
    "phone": {
      "label": "Call Now",
      "href": "tel:01279757777"
    }
  },
  "reviews": {
    "eyebrow": "Customer Feedback",
    "title": "What Our Customers Say",
    "action": {
      "label": "Read More Reviews",
      "href": "/reviews"
    },
    "items": [
      {
        "id": "review-slot-1",
        "name": "Google Review Slot 1",
        "text": "Connect your A2Z MOT Testing Google Business Profile to display genuine customer reviews, ratings, and review dates here."
      },
      {
        "id": "review-slot-2",
        "name": "Google Review Slot 2",
        "text": "Genuine motorist feedback from Bishop’s Stortford will appear here once your Google reviews are provided."
      },
      {
        "id": "review-slot-3",
        "name": "Google Review Slot 3",
        "text": "This space is reserved for authentic customer testimonials about MOT testing, servicing, and repairs."
      }
    ]
  },
  "process": {
    "eyebrow": "A Simple Process",
    "title": "Getting Your Vehicle the Care It Needs",
    "steps": [
      {
        "title": "Get in Touch",
        "description": "Contact our team to discuss your vehicle and the service you require.",
        "icon": "phone"
      },
      {
        "title": "Arrange an Appointment",
        "description": "Discuss your requirements and arrange a suitable appointment.",
        "icon": "calendar"
      },
      {
        "title": "Vehicle Inspection",
        "description": "Bring your vehicle to our garage for the agreed inspection or service.",
        "icon": "inspection"
      },
      {
        "title": "Service & Next Steps",
        "description": "Receive information about the work carried out and any further attention your vehicle may require.",
        "icon": "clipboard"
      }
    ]
  },
  "closingCta": {
    "variant": "centered",
    "headingLevel": "h2",
    "title": "Ready to Book Your MOT?",
    "description": "Get in touch with A2Z MOT Testing for professional MOT testing and vehicle care in Bishop's Stortford.",
    "background": {
      "src": "/images/workshop/suv-on-inspection-lift.png",
      "alt": "Mechanic working on a vehicle in a workshop",
      "position": "center"
    },
    "actions": [
      {
        "label": "Book an MOT Appointment",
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
  "faq": {
    "eyebrow": "Need Help?",
    "title": "Frequently Asked Questions",
    "description": "Straightforward answers about MOT testing, vehicle servicing, and booking your appointment in Bishop's Stortford.",
    "defaultOpenId": "mot-inclusions",
    "items": [
      {
        "id": "mot-inclusions",
        "question": "What is included in an MOT test?",
        "answer": "An MOT test checks essential safety and roadworthiness items set by the DVSA, including brakes, steering, suspension, tyres and wheels, lights, seatbelts, windscreen and wipers, horn, exhaust emissions, and vehicle structure."
      },
      {
        "id": "mot-due",
        "question": "When does my vehicle need an MOT?",
        "answer": "Check your current MOT certificate or MOT history for the expiry date. If you are unsure when your next test is due, contact our team for help."
      },
      {
        "id": "booking",
        "question": "How can I book an MOT appointment?",
        "answer": "Call or email our team to discuss a suitable appointment. Have your vehicle registration and preferred date ready so we can check availability."
      },
      {
        "id": "mot-failure",
        "question": "What happens if my vehicle fails its MOT?",
        "answer": "We will explain the test results and discuss the repairs needed. Contact our team to talk through the next steps and retest arrangements for your vehicle."
      },
      {
        "id": "combined-servicing",
        "question": "Can I book vehicle servicing alongside my MOT?",
        "answer": "Let our team know you would like servicing alongside your MOT when booking. We can discuss your vehicle's needs and check availability for both."
      },
      {
        "id": "repairs",
        "question": "Do you provide vehicle repair services?",
        "answer": "We provide vehicle servicing, diagnostics, and repair services. Contact our team with details of the problem so we can discuss how we can help."
      },
      {
        "id": "fleet",
        "question": "Do you offer fleet MOT and maintenance services?",
        "answer": "We offer fleet services for business vehicles. Speak to our team about your fleet size, MOT dates, and maintenance requirements to discuss suitable arrangements."
      }
    ]
  }
} satisfies {
  footer: FooterProps;
  navbar: NavbarProps;
  hero: HeroProps;
  featureMarquee: FeatureMarqueeProps;
  about: ImageTextSectionProps;
  services: ServicesSectionProps;
  bookingCta: HeroProps;
  whyChoose: WhyChooseSectionProps;
  gallery: GallerySectionProps;
  fleet: FleetSectionProps;
  reviews: ReviewsSectionProps;
  process: ProcessSectionProps;
  closingCta: HeroProps;
  faq: FaqSectionProps;
};
