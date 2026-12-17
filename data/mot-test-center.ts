import { businessAddressLines, businessAddress } from "@/data/business";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { ImageTextSectionProps } from "@/components/ImageTextSection/ImageTextSection.types";
import type { ServicesSectionProps } from "@/components/ServicesSection/ServicesSection.types";
import type { ReviewsSectionProps } from "@/components/ReviewsSection/ReviewsSection";
import type { GarageLocationProps } from "@/components/GarageLocation/GarageLocation.types";
import type { FaqSectionProps } from "@/components/FaqSection/FaqSection.types";
import type { WhyChooseSectionProps } from "@/components/WhyChooseSection/WhyChooseSection";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";
import type { Metadata } from "next";

export const motTestData = {
  "hero": {
    "background": {
      "src": "/images/mot/technician-underbody-inspection.jpg",
      "alt": "Technician inspecting the underside of a raised vehicle",
      "position": "center"
    },
    "preloadImage": true,
    "eyebrow": "Your Local MOT Test Centre",
    "title": [
      "Professional MOT Testing",
      "in Bishop’s Stortford"
    ],
    "description": "Book your MOT test with A2Z MOT Testing. Our team provides thorough vehicle inspections and straightforward advice to help keep your vehicle safe and roadworthy.",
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
    ],
    "features": [
      "Professional MOT Testing",
      "Experienced Technicians",
      "Customer-Focused Service"
    ]
  },
  "introduction": {
    "eyebrow": "Your Local MOT Test Centre",
    "title": "Keeping Your Vehicle Safe and Roadworthy",
    "paragraphs": [
      "An MOT test is an important part of maintaining your vehicle’s roadworthiness. At A2Z MOT Testing, we provide vehicle inspections to help motorists understand their vehicle’s condition and identify issues that may need attention.",
      "Regular annual MOT testing checks key safety systems—including brakes, tyres, steering, suspension, lights, and emissions—to help identify issues that need attention."
    ],
    "action": {
      "label": "Book an MOT Appointment",
      "href": "/contact-us",
      "icon": "calendar"
    },
    "background": "white",
    "variant": "mot",
    "accentSide": "left",
    "image": {
      "src": "/images/workshop/mechanics-car-repairs.webp",
      "alt": "Mechanics working on a car in a vehicle repair workshop",
      "width": 1880,
      "height": 1253
    }
  },
  "inspection": {
    "id": "mot-checks",
    "variant": "inspection",
    "eyebrow": "The MOT Inspection",
    "title": "What Does an MOT Test Check?",
    "description": "Key safety and environmental areas inspected during a standard MOT test.",
    "items": [
      {
        "title": "Brakes",
        "description": "Checking the vehicle’s braking system.",
        "icon": "brakes",
        "image": {
          "src": "/images/mot/checks/drilled-brake-disc.webp",
          "alt": "Close-up of a brake disc with the wheel removed"
        }
      },
      {
        "title": "Tyres & Wheels",
        "description": "Checking tyre condition, tread and safety.",
        "icon": "tyres",
        "image": {
          "src": "/images/mot/checks/alloy-wheel-and-tyre.webp",
          "alt": "Car tyre and alloy wheel with a visible brake caliper"
        }
      },
      {
        "title": "Lights & Signals",
        "description": "Inspecting headlights, indicators and other lights.",
        "icon": "lights",
        "image": {
          "src": "/images/mot/checks/illuminated-headlights.webp",
          "alt": "Front headlights illuminated on a parked car"
        }
      },
      {
        "title": "Steering & Suspension",
        "description": "Checking steering and suspension components.",
        "icon": "suspension",
        "image": {
          "src": "/images/mot/checks/yellow-suspension-spring.webp",
          "alt": "Close-up of a yellow suspension spring and shock absorber"
        }
      },
      {
        "title": "Seatbelts",
        "description": "Inspecting seatbelts and their condition.",
        "icon": "seatbelt",
        "image": {
          "src": "/images/mot/checks/car-seatbelt.webp",
          "alt": "Seatbelt across a car seat"
        }
      },
      {
        "title": "Exhaust & Emissions",
        "description": "Checking exhaust system condition and emissions.",
        "icon": "exhaust",
        "image": {
          "src": "/images/mot/checks/twin-exhaust-emissions.webp",
          "alt": "Twin exhaust pipes at the rear of a car"
        }
      },
      {
        "title": "Windscreen & Wipers",
        "description": "Checking visibility, windscreen and wiper condition.",
        "icon": "visibility",
        "image": {
          "src": "/images/mot/checks/windscreen-and-wipers.webp",
          "alt": "View through a car windscreen with wipers at its base"
        }
      },
      {
        "title": "Vehicle Structure",
        "description": "Inspecting relevant structural and body components.",
        "icon": "structure",
        "image": {
          "src": "/images/mot/checks/technician-structural-component-inspection.webp",
          "alt": "Technician examining a component beside a raised car"
        }
      }
    ],
    "action": {
      "label": "View more",
      "href": "#mot-advisories"
    },
    "note": "All MOT inspections are carried out in accordance with applicable DVSA testing standards and statutory requirements."
  },
  "advisories": {
    "id": "mot-advisories",
    "eyebrow": "MOT Advisories & Repairs",
    "title": "What Happens If Your Vehicle Fails Its MOT?",
    "paragraphs": [
      "If your vehicle does not pass its MOT, the test result will identify the relevant failures and advisories. Our team can discuss the findings and any repair requirements with you."
    ],
    "bullets": [
      "Understand your MOT test result.",
      "Identify issues requiring attention.",
      "Discuss suitable repair options."
    ],
    "action": {
      "label": "Book an MOT Appointment",
      "href": "/contact-us",
      "icon": "calendar"
    },
    "variant": "mot",
    "background": "blue",
    "showImageAccent": false,
    "image": {
      "src": "/images/mot/technician-underbody-repairs.webp",
      "alt": "Mechanic working beneath a vehicle on a workshop lift",
      "width": 1880,
      "height": 1253
    }
  },
  "vehicleTypes": {
    "id": "vehicle-mot-testing",
    "eyebrow": "Vehicle MOT Testing",
    "title": "MOT Testing for Your Vehicle",
    "description": "Speak with our Bishop’s Stortford team to confirm availability for your specific vehicle type.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "Cars",
        "description": "Annual MOT testing for everyday passenger cars and family vehicles.",
        "href": "/contact-us",
        "image": {
          "src": "/images/mot/technician-wheel-arch-inspection.webp",
          "alt": "Technician inspecting a car with its wheel removed"
        }
      },
      {
        "title": "Light Commercial Vehicles",
        "description": "MOT inspections for vans and light commercial vehicles subject to authorised testing class.",
        "href": "/contact-us",
        "image": {
          "src": "/images/vehicles/white-commercial-vans.webp",
          "alt": "Two white light commercial vans"
        }
      },
      {
        "title": "Business Fleet Vehicles",
        "description": "Scheduled MOT testing and maintenance support for local company vehicles.",
        "href": "/contact-us",
        "image": {
          "src": "/images/vehicles/mercedes-cars-row.webp",
          "alt": "A row of cars parked outside a dealership"
        }
      }
    ],
    "note": "Please confirm your vehicle’s exact MOT testing class with our team on 01279 757 777 when booking."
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
  "bookingCta": {
    "variant": "banner",
    "background": {
      "src": "/images/workshop/volkswagen-engine-inspection.webp",
      "alt": "Inspection of a Volkswagen engine bay",
      "position": "center 65%"
    },
    "headingLevel": "h2",
    "title": "Is Your MOT Due?",
    "description": "Book your MOT test with A2Z MOT Testing in Bishop’s Stortford. Get in touch with our team to arrange your appointment.",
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
  "location": {
    "variant": "contact",
    "eyebrow": "Find Our Garage",
    "title": "Visit A2Z MOT Testing",
    "description": "",
    "businessName": "A2Z MOT Testing",
    "address": businessAddress,
    "locationDetails": [],
    "directionsLabel": "Get Directions",
    "mapsLabel": "Open in Google Maps",
    "mapTitle": "A2Z MOT Testing garage location in Bishop’s Stortford",
    "contact": {
      "phone": {
        "label": "01279 757 777",
        "href": "tel:01279757777"
      },
      "email": "a2zmottesting@gmail.com",
      "openingHoursText": "Call 01279 757 777 to confirm current opening hours.",
      "callLabel": "Call Now"
    }
  },
  "closingCta": {
    "variant": "centered",
    "background": {
      "src": "/images/workshop/mercedes-engine-diagnostic-check.webp",
      "alt": "Technician carrying out checks in a Mercedes-Benz engine bay",
      "position": "center"
    },
    "headingLevel": "h2",
    "title": "Keep Your Vehicle Roadworthy with A2Z",
    "description": "Arrange your MOT appointment today and let our team help you with your vehicle inspection.",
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
  "faq": {
    "eyebrow": "Need Help?",
    "title": "Frequently Asked Questions",
    "description": "Answers to common questions about MOT inspections and booking your visit to A2Z MOT Testing.",
    "defaultOpenId": "mot-checks",
    "items": [
      {
        "id": "mot-checks",
        "question": "What does an MOT test check?",
        "answer": "The inspection covers key safety and environmental areas, including brakes, tyres and wheels, lights, steering and suspension, seatbelts, exhaust and emissions, windscreen and wipers, and relevant vehicle structure."
      },
      {
        "id": "mot-booking",
        "question": "How can I book an MOT appointment?",
        "answer": "Call 01279 757 777 or use our contact page to discuss availability. Have your vehicle registration, vehicle type, and preferred date ready when you get in touch."
      },
      {
        "id": "mot-result",
        "question": "What happens if my vehicle fails its MOT?",
        "answer": "Your test result will identify the failures and advisories. Our team can explain the findings and discuss any repair requirements and suitable next steps with you."
      },
      {
        "id": "mot-vehicles",
        "question": "Can you test vans and business fleet vehicles?",
        "answer": "Contact our team to confirm availability for your specific vehicle type and exact MOT testing class. We can also discuss scheduled testing and maintenance requirements for business vehicles."
      },
      {
        "id": "mot-location",
        "question": "Where is A2Z MOT Testing located?",
        "answer": "You can find us at A2Z MOT Testing LTD, Twyford Industrial Estate, Unit 2 Twyford Rd, Bishop's Stortford CM23 3LJ, United Kingdom. Use the directions link above to plan your journey, and call us to confirm current opening hours."
      }
    ]
  },
  "specialists": {
    "variant": "dark",
    "eyebrow": "Why Choose A2Z",
    "title": "Your Local MOT Testing Specialists",
    "items": [
      {
        "title": "Professional MOT Testing",
        "description": "Thorough vehicle inspections focused on safety and roadworthiness.",
        "icon": "shield"
      },
      {
        "title": "Experienced Technicians",
        "description": "Knowledgeable automotive staff dedicated to careful inspection work.",
        "icon": "team"
      },
      {
        "title": "Professional Workshop Equipment",
        "description": "Dedicated testing bays, ramps, and diagnostic tools on site.",
        "icon": "equipment"
      },
      {
        "title": "Customer-Focused Approach",
        "description": "Clear communication and straightforward support from booking to collection.",
        "icon": "support"
      }
    ],
    "image": {
      "src": "/images/mot/technician-underbody-work-light.webp",
      "alt": "Technician inspecting the underside of a car with a work light"
    }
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
    "activeHref": "/mot-test-center"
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
    "title": "MOT Test Centre | A2Z MOT Testing",
    "description": "MOT testing in Bishop’s Stortford with A2Z MOT Testing. Explore inspection checks, repair guidance, and booking information."
  }
} satisfies {
  hero: HeroProps;
  introduction: ImageTextSectionProps;
  inspection: ServicesSectionProps;
  advisories: ImageTextSectionProps;
  vehicleTypes: ServicesSectionProps;
  reviews: ReviewsSectionProps;
  bookingCta: HeroProps;
  location: GarageLocationProps;
  closingCta: HeroProps;
  faq: FaqSectionProps;
  specialists: WhyChooseSectionProps;
  navbar: NavbarProps;
  footer: FooterProps;
  metadata: Metadata;
};
