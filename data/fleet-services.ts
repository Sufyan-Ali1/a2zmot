import { businessAddressLines, businessFacebookUrl, businessInstagramUrl } from "@/data/business";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { ImageTextSectionProps } from "@/components/ImageTextSection/ImageTextSection.types";
import type { FaqSectionProps } from "@/components/FaqSection/FaqSection.types";
import type { ServicesSectionProps } from "@/components/ServicesSection/ServicesSection.types";
import type { ProcessSectionProps } from "@/components/ProcessSection/ProcessSection";
import type { WhyChooseSectionProps } from "@/components/WhyChooseSection/WhyChooseSection";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";
import type { Metadata } from "next";

export const fleetSupportData = {
  "hero": {
    "eyebrow": "Business & Fleet Support",
    "title": [
      "Fleet Services",
      "in Bishop’s Stortford"
    ],
    "description": "Discuss servicing, maintenance and MOT support for your business vehicles with A2Z MOT Testing in Bishop’s Stortford.",
    "background": {
      "src": "/images/vehicles/fleet-parking-aerial.jpg",
      "alt": "Aerial view of vehicles parked in a fleet parking area",
      "position": "center"
    },
    "preloadImage": true,
    "actions": [
      {
        "label": "Discuss Your Fleet",
        "href": "/contact-us",
        "icon": "message",
        "variant": "primary"
      },
      {
        "label": "Call Our Team",
        "href": "tel:01279757777",
        "icon": "phone",
        "variant": "secondary"
      }
    ],
    "features": [
      "Business Vehicle Maintenance",
      "MOT & Servicing Support",
      "Straightforward Advice"
    ]
  },
  "introduction": {
    "eyebrow": "Fleet Services",
    "title": "Vehicle Care That Supports Your Business",
    "paragraphs": [
      "Managing several vehicles means coordinating maintenance requirements and inspection dates. Our team can discuss the needs of your business fleet and the servicing or testing support available for each vehicle type.",
      "Get in touch with your fleet size, vehicle details and preferred schedules. We can confirm availability, discuss exact MOT testing classes and help you plan suitable appointments."
    ],
    "image": {
      "src": "/images/vehicles/bmw-business-cars-row.webp",
      "alt": "A row of dark BMW business cars parked beneath a canopy",
      "width": 1880,
      "height": 1253
    },
    "variant": "mot",
    "background": "white",
    "accentSide": "left",
    "action": {
      "label": "Discuss Your Fleet Requirements",
      "href": "/contact-us",
      "icon": "calendar"
    }
  },
  "faq": {
    "eyebrow": "Need Help?",
    "title": "Frequently Asked Questions",
    "description": "Answers to common questions about MOT testing, servicing and maintenance support for business fleets.",
    "defaultOpenId": "fleet-support-options",
    "items": [
      {
        "id": "fleet-support-options",
        "question": "What support is available for business fleets?",
        "answer": "We can discuss MOT testing, routine servicing, repairs, diagnostics, tyres and ongoing maintenance requirements for your business vehicles. Contact our team to confirm availability for the work you need."
      },
      {
        "id": "fleet-vehicle-types",
        "question": "Which business vehicle types can you support?",
        "answer": "Speak to our team about company cars, commercial vans and small business fleets. Provide your vehicle details so we can confirm suitable services and the exact MOT testing class for each vehicle."
      },
      {
        "id": "fleet-appointments",
        "question": "How do I arrange appointments for multiple vehicles?",
        "answer": "Contact us with your fleet size, vehicle registrations, the work required and your preferred dates. Our team can discuss availability and suitable arrangements for bringing your vehicles to the garage."
      },
      {
        "id": "fleet-service-mot",
        "question": "Can I discuss servicing and MOT testing together?",
        "answer": "Yes. Tell us which vehicles need servicing and MOT testing when you get in touch. We can discuss their maintenance requirements and check availability for the appointments you need."
      },
      {
        "id": "fleet-repairs",
        "question": "Can you investigate faults affecting a fleet vehicle?",
        "answer": "Tell our team about any warning lights, unusual noises or performance concerns. We can discuss appropriate inspection or diagnostic options and explain any repair requirements identified."
      },
      {
        "id": "fleet-contact",
        "question": "How can I discuss my fleet’s requirements?",
        "answer": "Call 01279 757 777 or use our contact page. Include the type and number of vehicles your business operates, along with your servicing, MOT or repair requirements."
      }
    ]
  },
  "services": {
    "id": "fleet-support",
    "variant": "catalog",
    "background": "muted",
    "eyebrow": "What We Can Help With",
    "title": "Automotive Support for Your Business Fleet",
    "description": "Explore the vehicle services that may support your business fleet. Contact us to confirm availability and discuss your requirements.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "Fleet MOT Testing",
        "description": "Arrange MOT testing enquiries for your business vehicles and discuss how to plan upcoming vehicle inspections.",
        "href": "/contact-us",
        "image": {
          "src": "/images/vehicles/utility-pickup-fleet.webp",
          "alt": "A row of utility pickup vehicles with enclosed cargo bodies"
        }
      },
      {
        "title": "Fleet Vehicle Servicing",
        "description": "Discuss routine servicing requirements to help maintain the condition and performance of your business vehicles.",
        "href": "/contact-us",
        "image": {
          "src": "/images/vehicles/white-flatbed-trucks-row.webp",
          "alt": "Overhead view of white flatbed commercial trucks parked in a row"
        }
      },
      {
        "title": "Fleet Vehicle Repairs",
        "description": "Speak to our team about mechanical issues and repair requirements affecting your business vehicles.",
        "href": "/contact-us",
        "image": {
          "src": "/images/vehicles/postal-delivery-vans-at-night.webp",
          "alt": "Rows of postal delivery vans parked in a depot at night"
        }
      },
      {
        "title": "Fleet Diagnostics",
        "description": "Diagnostic checks to help investigate vehicle faults and dashboard warning lights.",
        "href": "/contact-us",
        "image": {
          "src": "/images/workshop/vehicle-service-bays.jpg",
          "alt": "Vehicles undergoing maintenance in a bright automotive workshop"
        }
      },
      {
        "title": "Tyres & Wheel Balancing",
        "description": "Discuss tyre-related requirements and wheel balancing for vehicles within your business fleet.",
        "href": "/contact-us",
        "image": {
          "src": "/images/vehicles/mercedes-alloy-wheel-closeup.webp",
          "alt": "Close-up of a silver Mercedes-Benz front wheel and tyre"
        }
      },
      {
        "title": "Fleet Maintenance Support",
        "description": "Discuss your fleet’s ongoing maintenance requirements and the services available from our garage.",
        "href": "/contact-us",
        "image": {
          "src": "/images/vehicles/suv-business-fleet.webp",
          "alt": "A row of SUVs parked in a vehicle lot"
        }
      }
    ]
  },
  "vehicles": {
    "id": "fleet-vehicle-types",
    "variant": "vehicles",
    "eyebrow": "Business Vehicles",
    "title": "Fleet Support for Different Business Vehicles",
    "items": [
      {
        "title": "Company Cars",
        "description": "Automotive maintenance and MOT enquiries for cars used by businesses and company teams.",
        "image": {
          "src": "/images/vehicles/yellow-delivery-vans.webp",
          "alt": "Yellow delivery vans parked along a city street"
        }
      },
      {
        "title": "Commercial Vans",
        "description": "Discuss servicing, MOT testing and vehicle repair requirements for your commercial vans.",
        "image": {
          "src": "/images/vehicles/white-commercial-vans.webp",
          "alt": "Two white Mercedes-Benz commercial vans"
        }
      },
      {
        "title": "Small Business Fleets",
        "description": "Speak to our team about automotive support for businesses managing multiple vehicles.",
        "image": {
          "src": "/images/vehicles/compact-commercial-van.webp",
          "alt": "A compact silver commercial van parked outside a modern building"
        }
      }
    ]
  },
  "process": {
    "emphasis": "all",
    "background": "muted",
    "eyebrow": "A Straightforward Process",
    "title": "Getting Your Fleet the Support It Needs",
    "steps": [
      {
        "title": "Tell Us About Your Fleet",
        "description": "Contact our team and explain the type and number of vehicles your business operates.",
        "icon": "car"
      },
      {
        "title": "Discuss Your Requirements",
        "description": "Talk to us about your MOT, servicing, maintenance or repair requirements.",
        "icon": "message"
      },
      {
        "title": "Arrange Vehicle Appointments",
        "description": "Discuss suitable arrangements for bringing your vehicles to our garage.",
        "icon": "calendar"
      },
      {
        "title": "Vehicle Service & Next Steps",
        "description": "Your vehicle receives the agreed service, inspection or repair, with any further requirements discussed with you.",
        "icon": "clipboard"
      }
    ]
  },
  "whyChoose": {
    "variant": "fleet",
    "eyebrow": "Why Work with A2Z",
    "title": "Practical Automotive Support for Your Business",
    "image": {
      "src": "/images/workshop/black-bmw-outside-garage.webp",
      "alt": "Black BMW parked outside the garage workshop"
    },
    "items": [
      {
        "title": "Multiple Vehicle Support",
        "description": "Discuss the requirements of your business fleet.",
        "icon": "truck"
      },
      {
        "title": "MOT & Maintenance",
        "description": "Enquire about MOT testing and routine vehicle maintenance.",
        "icon": "shield"
      },
      {
        "title": "Repair & Diagnostics",
        "description": "Get assistance with vehicle faults and repair requirements.",
        "icon": "equipment"
      },
      {
        "title": "Direct Communication",
        "description": "Speak with our team about your fleet’s automotive needs.",
        "icon": "message"
      }
    ]
  },
  "cta": {
    "variant": "banner",
    "headingLevel": "h2",
    "title": "Keep Your Business Fleet Moving",
    "description": "From MOT testing to vehicle maintenance, speak to A2Z MOT Testing about the automotive support your business needs.",
    "actions": [
      {
        "label": "Discuss Your Fleet",
        "href": "/contact-us",
        "icon": "message",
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
    "activeHref": "/fleet-services"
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
  },
  "metadata": {
    "title": "Fleet Services | A2Z MOT Testing",
    "description": "Discuss servicing, maintenance and MOT support for your business vehicles with A2Z MOT Testing in Bishop’s Stortford."
  }
} satisfies {
  hero: HeroProps;
  introduction: ImageTextSectionProps;
  faq: FaqSectionProps;
  services: ServicesSectionProps;
  vehicles: ServicesSectionProps;
  process: ProcessSectionProps;
  whyChoose: WhyChooseSectionProps;
  cta: HeroProps;
  navbar: NavbarProps;
  footer: FooterProps;
  metadata: Metadata;
};
