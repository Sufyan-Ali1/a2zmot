import type { FaqSectionProps } from "@/components/FaqSection/FaqSection.types";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { ProcessSectionProps } from "@/components/ProcessSection/ProcessSection";
import type { WhyChooseSectionProps } from "@/components/WhyChooseSection/WhyChooseSection";
import type { ReviewsSectionProps } from "@/components/ReviewsSection/ReviewsSection";
import type { ImageTextSectionProps } from "@/components/ImageTextSection/ImageTextSection.types";
import type { ServicesSectionProps } from "@/components/ServicesSection/ServicesSection.types";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";
import type { Metadata } from "next";

export const servicesData = {
  "faq": {
    "eyebrow": "Need Help?",
    "title": "Frequently Asked Questions",
    "description": "Answers to common questions about vehicle servicing, diagnostics and repairs at A2Z MOT Testing.",
    "defaultOpenId": "available-services",
    "items": [
      {
        "id": "available-services",
        "question": "What vehicle services do you offer?",
        "answer": "Our services include routine servicing, diagnostics, brakes, suspension, exhausts, tyres, batteries, clutch and gearbox work, cambelts, MOT testing and fleet support. Contact our team to discuss your vehicle’s requirements and confirm availability."
      },
      {
        "id": "booking-service",
        "question": "How can I book a service or repair?",
        "answer": "Call 01279 757 777 or use our contact page to discuss an appointment. Have your vehicle registration, the work you need, and your preferred date ready when you get in touch."
      },
      {
        "id": "choosing-service",
        "question": "What if I am unsure which service my vehicle needs?",
        "answer": "Tell our team about the symptoms, warning lights or maintenance concerns you have noticed. We can discuss your requirements and suitable inspection or diagnostic options."
      },
      {
        "id": "service-and-mot",
        "question": "Can I arrange servicing alongside my MOT?",
        "answer": "Let our team know you would like both when booking. We can discuss your vehicle’s needs and check availability for servicing and MOT testing together."
      },
      {
        "id": "repair-cost",
        "question": "Can I discuss repair costs before work begins?",
        "answer": "Contact our team with your vehicle details and the work required. Some faults may need inspection before repair requirements and costs can be discussed."
      },
      {
        "id": "business-vehicles",
        "question": "Do you support business and fleet vehicles?",
        "answer": "We offer maintenance and MOT support for business vehicles. Get in touch with your fleet size, vehicle types and maintenance requirements to discuss suitable arrangements and confirm testing availability."
      }
    ]
  },
  "motCta": {
    "variant": "banner",
    "headingLevel": "h2",
    "eyebrow": "Our Speciality",
    "title": "Is Your Vehicle Due for an MOT?",
    "description": "Book your MOT test with A2Z MOT Testing in Bishop’s Stortford. Get in touch with our team to arrange your vehicle inspection.",
    "actions": [
      {
        "label": "Book Your MOT",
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
    ],
    "emphasis": "all"
  },
  "whyChoose": {
    "image": {
      "src": "/images/vehicles/parked-performance-cars.webp",
      "alt": "Rows of parked performance cars outside a workshop"
    },
    "eyebrow": "Why Choose A2Z",
    "title": "Professional Automotive Care You Can Rely On",
    "items": [
      {
        "title": "Professional Approach",
        "description": "Focused on delivering reliable automotive services.",
        "icon": "shield"
      },
      {
        "title": "Experienced Team",
        "description": "Technicians dedicated to vehicle care.",
        "icon": "team"
      },
      {
        "title": "Professional Equipment",
        "description": "Suitable equipment for vehicle inspections and diagnostics.",
        "icon": "equipment"
      },
      {
        "title": "Customer-Focused Service",
        "description": "A helpful and straightforward customer experience.",
        "icon": "support"
      }
    ]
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
  "closingCta": {
    "variant": "centered",
    "background": {
      "src": "/images/workshop/mechanics-car-repairs.webp",
      "alt": "Mechanics working on a car in a vehicle repair workshop",
      "position": "center"
    },
    "headingLevel": "h2",
    "title": [
      "Need Professional Help",
      "with Your Vehicle?"
    ],
    "description": "Contact A2Z MOT Testing to discuss your MOT, servicing or vehicle maintenance requirements.",
    "actions": [
      {
        "label": "Book an Appointment",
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
  "hero": {
    "background": {
      "src": "/images/workshop/white-car-on-service-lift.jpg",
      "alt": "White car on a service lift in the workshop",
      "position": "center"
    },
    "preloadImage": true,
    "eyebrow": "Professional Vehicle Care",
    "title": [
      "Vehicle Servicing & Repairs",
      "in Bishop’s Stortford"
    ],
    "description": "From routine servicing to diagnostics and repairs, get professional support for your vehicle at A2Z MOT Testing. Speak to our team about the care your vehicle needs.",
    "actions": [
      {
        "label": "Book a Service",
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
    ],
    "features": [
      "Vehicle Servicing & Repairs",
      "Experienced Technicians",
      "Customer-Focused Service"
    ]
  },
  "introduction": {
    "eyebrow": "Your Local Automotive Garage",
    "title": "Keeping Your Vehicle Safe and Reliable",
    "paragraphs": [
      "At A2Z MOT Testing, we provide vehicle servicing, diagnostics and repairs to help motorists care for their vehicles. Our team can discuss your requirements and help identify the right support for your vehicle.",
      "Whether you need routine maintenance, help investigating a dashboard warning light, or advice about a mechanical issue, get in touch with our Bishop’s Stortford team to discuss availability and suitable next steps."
    ],
    "action": {
      "label": "Book a Service Appointment",
      "href": "/contact-us",
      "icon": "calendar"
    },
    "background": "white",
    "variant": "mot",
    "accentSide": "left",
    "image": {
      "src": "/images/workshop/bright-vehicle-repair-bay.webp",
      "alt": "Vehicle raised on a lift inside a bright automotive workshop",
      "width": 1880,
      "height": 1253
    }
  },
  "services": {
    "id": "garage-services",
    "variant": "catalog",
    "eyebrow": "What We Do",
    "title": "Explore Our Garage Services",
    "description": "Discover our range of automotive services and find the right support for your vehicle.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "Interim Service",
        "description": "Routine vehicle maintenance to help maintain performance and reliability.",
        "href": "/services/interim-service",
        "image": {
          "src": "/images/services/interim-service-oil-dipstick.webp",
          "alt": "Mechanic checking the oil dipstick in a car engine"
        }
      },
      {
        "title": "Full Service",
        "description": "Routine servicing and maintenance checks to help keep your vehicle running reliably.",
        "href": "/services/full-service",
        "image": {
          "src": "/images/services/full-service-engine-maintenance.webp",
          "alt": "Mechanic servicing a vehicle with the bonnet open"
        }
      },
      {
        "title": "Suspension",
        "description": "Inspection and repair of suspension components to support safe and comfortable driving.",
        "href": "/services/suspension",
        "image": {
          "src": "/images/services/technician-suspension-inspection.webp",
          "alt": "Mechanic inspecting suspension components beneath a raised vehicle"
        }
      },
      {
        "title": "Computer Diagnostics",
        "description": "Electronic diagnostic checks to investigate dashboard warning lights and vehicle faults.",
        "href": "/services/computer-diagnostics",
        "image": {
          "src": "/images/services/vehicle-diagnostic-tablet.webp",
          "alt": "Technician using a diagnostic tablet inside a car"
        }
      },
      {
        "title": "Brakes",
        "description": "Brake inspections and repairs to help maintain reliable braking performance.",
        "href": "/services/brakes",
        "image": {
          "src": "/images/services/brake-disc-and-caliper.webp",
          "alt": "Brake disc and caliper exposed with the wheel removed"
        }
      },
      {
        "title": "Exhaust",
        "description": "Exhaust system checks and repairs to address leaks, damage and unusual noise.",
        "href": "/services/exhaust",
        "image": {
          "src": "/images/services/underbody-exhaust-system.webp",
          "alt": "Exhaust system beneath a raised vehicle"
        }
      },
      {
        "title": "Wheel & Tyres",
        "description": "Tyre checks, replacement and wheel balancing to support everyday driving.",
        "href": "/services/wheel-tyres",
        "image": {
          "src": "/images/workshop/tyres-and-tool-cabinets.webp",
          "alt": "Car tyres and wheels beside workshop tools and equipment"
        }
      },
      {
        "title": "MOT Testing",
        "description": "Professional MOT inspections to assess your vehicle’s roadworthiness and identify issues requiring attention.",
        "href": "/mot-test-center",
        "image": {
          "src": "/images/services/mot-underbody-inspection.webp",
          "alt": "Technician inspecting the underside of a raised vehicle"
        }
      },
      {
        "title": "Batteries",
        "description": "Battery testing and replacement to help resolve starting and electrical power issues.",
        "href": "/services/batteries",
        "image": {
          "src": "/images/services/car-battery-jump-leads.webp",
          "alt": "Car battery connected to red and black jump leads"
        }
      },
      {
        "title": "Clutch & Gear",
        "description": "Clutch and gearbox inspection and repairs to address gear changes and transmission faults.",
        "href": "/services/clutch-gearbox",
        "image": {
          "src": "/images/services/gearbox-gears.webp",
          "alt": "Close-up of metal gears inside a gearbox"
        }
      },
      {
        "title": "Cambelt",
        "description": "Cambelt checks and replacement in line with your vehicle’s maintenance requirements.",
        "href": "/services/cambelt",
        "image": {
          "src": "/images/services/engine-belts-and-pulleys.webp",
          "alt": "Close-up of engine belts and pulleys"
        }
      },
      {
        "title": "Engine Diagnostics",
        "description": "Engine fault investigation to help identify performance issues and the repairs needed.",
        "href": "/services/engine-diagnostics",
        "image": {
          "src": "/images/services/engine-diagnostic-inspection.webp",
          "alt": "Technician checking components in a car engine bay"
        }
      },
      {
        "title": "Engine Oil Change",
        "description": "Engine oil and filter changes to help keep your engine running smoothly.",
        "href": "/services/engine-oil-change",
        "image": {
          "src": "/images/services/engine-oil-refill.webp",
          "alt": "Fresh engine oil being poured into a vehicle"
        }
      },
      {
        "title": "Fleet Services",
        "description": "Automotive maintenance and MOT support for businesses managing multiple vehicles.",
        "href": "/fleet-services",
        "image": {
          "src": "/images/vehicles/fleet-parking-overhead.webp",
          "alt": "Aerial view of a fleet of white vehicles in a parking area"
        }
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
    "activeHref": "/services"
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
      "address": [
        "UNIT 2 Twyford road, Bishops Stortford,",
        "CM23 3LJ"
      ],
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
  "metadata": {
    "title": "Garage Services | A2Z MOT Testing",
    "description": "Explore vehicle servicing, diagnostics, repairs and MOT testing at A2Z MOT Testing in Bishop’s Stortford."
  }
} satisfies {
  faq: FaqSectionProps;
  motCta: HeroProps;
  process: ProcessSectionProps;
  whyChoose: WhyChooseSectionProps;
  reviews: ReviewsSectionProps;
  closingCta: HeroProps;
  hero: HeroProps;
  introduction: ImageTextSectionProps;
  services: ServicesSectionProps;
  navbar: NavbarProps;
  footer: FooterProps;
  metadata: Metadata;
};
