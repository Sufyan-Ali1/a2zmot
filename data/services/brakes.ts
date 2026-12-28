import { businessAddressLines, businessFacebookUrl, businessInstagramUrl } from "@/data/business";
import type { ServiceDetailData } from "./types";

export const brakesData = {
  "warnings": {
    "variant": "warnings",
    "background": "blue",
    "columns": 3,
    "eyebrow": "Know the Warning Signs",
    "title": "Signs Your Vehicle May Need Brake Attention",
    "description": "Your vehicle may show several warning signs when braking components become worn or develop a fault. Recognising these changes early can help you arrange an appropriate inspection.",
    "items": [
      {
        "title": "Squealing or Grinding Noises",
        "description": "Unusual noises when applying the brakes may indicate worn brake pads or other braking component issues.",
        "icon": "noise"
      },
      {
        "title": "Brake Pedal Vibration",
        "description": "Vibration or pulsing through the brake pedal may indicate a problem requiring inspection.",
        "icon": "vibration"
      },
      {
        "title": "Reduced Braking Performance",
        "description": "If your vehicle takes longer to slow down or braking feels different, arrange an inspection promptly.",
        "icon": "gauge"
      },
      {
        "title": "Brake Warning Light",
        "description": "A brake system warning light may indicate a fault that needs further investigation.",
        "icon": "warning"
      },
      {
        "title": "Vehicle Pulling to One Side",
        "description": "If the vehicle pulls to one side during braking, the braking system should be checked.",
        "icon": "direction"
      },
      {
        "title": "Soft or Spongy Brake Pedal",
        "description": "A brake pedal that feels unusually soft may indicate a hydraulic or brake fluid-related problem.",
        "icon": "droplet"
      }
    ],
    "notice": {
      "label": "Important:",
      "text": "If your brakes feel unsafe, braking performance is significantly reduced or a serious brake warning appears, stop driving as soon as it is safe to do so and arrange professional assistance."
    }
  },
  "components": {
    "variant": "components",
    "eyebrow": "Understanding Your Brakes",
    "title": "Key Components of Your Vehicle's Braking System",
    "description": "A vehicle braking system uses several components working together to slow down and stop the vehicle. Understanding their roles can help motorists recognise why regular inspection and maintenance matter.",
    "image": {
      "src": "/images/services/brakes/exposed-brake-assembly.jpg",
      "alt": "Exposed brake disc and caliper assembly in a wheel arch"
    },
    "items": [
      {
        "title": "Brake Pads",
        "description": "Brake pads create friction against the brake discs to help slow down the vehicle.",
        "icon": "layers"
      },
      {
        "title": "Brake Discs",
        "description": "Brake discs rotate with the wheels and work with the brake pads to create the friction needed for braking.",
        "icon": "disc"
      },
      {
        "title": "Brake Calipers",
        "description": "Brake calipers hold the brake pads and apply pressure to them against the discs.",
        "icon": "pressure"
      },
      {
        "title": "Brake Fluid",
        "description": "Brake fluid transfers hydraulic pressure through the braking system when the brake pedal is applied.",
        "icon": "droplet"
      }
    ]
  },
  "process": {
    "variant": "cards",
    "emphasis": "all",
    "eyebrow": "Our Approach",
    "title": "How We Approach Brake Inspection & Repairs",
    "description": "We follow a straightforward approach to understanding brake-related concerns and discussing the appropriate work for your vehicle.",
    "steps": [
      {
        "title": "Initial Enquiry",
        "description": "Tell us about your vehicle and any braking issues you have noticed.",
        "icon": "phone"
      },
      {
        "title": "Brake System Inspection",
        "description": "Arrange an inspection to assess the relevant braking components and identify visible signs of wear or faults.",
        "icon": "search"
      },
      {
        "title": "Findings & Recommendations",
        "description": "We explain the inspection findings and discuss the appropriate repair or replacement requirements.",
        "icon": "clipboard"
      },
      {
        "title": "Agreed Brake Work",
        "description": "Once the work has been agreed, the relevant brake maintenance or repairs are carried out.",
        "icon": "repair"
      }
    ]
  },
  "whyChoose": {
    "variant": "stacked",
    "eyebrow": "Why Choose A2Z",
    "title": "Brake Care with a Practical, Professional Approach",
    "description": "Your vehicle's braking system deserves proper attention. At A2Z MOT Testing, we help customers discuss brake-related concerns, understand inspection findings and explore appropriate maintenance and repair options.",
    "image": {
      "src": "/images/mot/technician-wheel-arch-inspection.webp",
      "alt": "Technician inspecting a raised car with its wheel removed"
    },
    "items": [
      {
        "title": "Brake System Knowledge",
        "description": "Enquire about common braking system issues and maintenance.",
        "icon": "disc"
      },
      {
        "title": "Component Inspection",
        "description": "Discuss the condition of brake pads, discs and other components.",
        "icon": "search"
      },
      {
        "title": "Repair Solutions",
        "description": "Explore appropriate repair and replacement requirements.",
        "icon": "repair"
      },
      {
        "title": "Clear Communication",
        "description": "Understand the findings and work being recommended.",
        "icon": "message"
      },
      {
        "title": "Local Automotive Support",
        "description": "Access brake-related service enquiries in Bishop's Stortford.",
        "icon": "location"
      }
    ]
  },
  "roadworthiness": {
    "variant": "feature",
    "background": "blue",
    "showImageAccent": false,
    "eyebrow": "Brakes & Roadworthiness",
    "title": "Brake Condition and Your Vehicle's MOT",
    "paragraphs": [
      "Braking performance and the condition of braking components are important aspects of vehicle roadworthiness. During an MOT test, the braking system is assessed in accordance with the applicable inspection requirements.",
      "If a brake-related issue is identified during an MOT test, further inspection or repairs may be required. Our team can discuss the findings and the appropriate next steps."
    ],
    "image": {
      "src": "/images/services/brakes/brake-disc-and-caliper.jpg",
      "alt": "Close-up of a vehicle brake disc and caliper",
      "width": 900,
      "height": 601
    },
    "action": {
      "label": "Explore Our MOT Testing Service →",
      "href": "/mot-test-center"
    }
  },
  "bookingCta": {
    "variant": "centered",
    "headingLevel": "h2",
    "title": "Concerned About Your Vehicle's Brakes?",
    "description": "Don't ignore unusual noises or changes in braking performance. Contact A2Z MOT Testing to discuss your brake inspection, repair or replacement requirements.",
    "actions": [
      {
        "label": "Book a Brake Appointment",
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
    "background": {
      "src": "/images/mot/checks/drilled-brake-disc.webp",
      "alt": "Close-up of a brake disc with the wheel removed",
      "position": "center"
    }
  },
  "relatedServices": {
    "id": "related-services",
    "variant": "related",
    "eyebrow": "Explore More Services",
    "title": "More Automotive Services at A2Z",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "MOT Testing",
        "description": "Vehicle MOT inspections to assess roadworthiness.",
        "image": {
          "src": "/images/services/mot-underbody-inspection.webp",
          "alt": "Technician inspecting the underside of a raised vehicle"
        },
        "href": "/mot-test-center"
      },
      {
        "title": "Vehicle Servicing",
        "description": "Routine maintenance to support vehicle condition and reliability.",
        "image": {
          "src": "/images/services/full-service-engine-maintenance.webp",
          "alt": "Mechanic working in a car engine bay with the bonnet open"
        },
        "href": "/services/full-service"
      },
      {
        "title": "Vehicle Diagnostics",
        "description": "Diagnostic checks for warning lights and vehicle faults.",
        "image": {
          "src": "/images/services/vehicle-diagnostic-tablet.webp",
          "alt": "Technician using a diagnostic tablet connected to a car"
        },
        "href": "/services/engine-diagnostics"
      },
      {
        "title": "General Vehicle Repairs",
        "description": "Mechanical repair enquiries for cars and light vehicles.",
        "image": {
          "src": "/images/workshop/mechanics-car-repairs.webp",
          "alt": "Mechanics working on a car in a repair workshop"
        },
        "href": "/services#garage-services"
      }
    ]
  },
  "closingCta": {
    "variant": "centered",
    "headingLevel": "h2",
    "title": [
      "Keep Your Vehicle's",
      "Braking System in Check"
    ],
    "description": "Speak to A2Z MOT Testing in Bishop’s Stortford about brake inspections, maintenance and repair requirements.",
    "background": {
      "src": "/images/services/brakes/red-brake-caliper.jpg",
      "alt": "Close-up of a red brake caliper behind an alloy wheel",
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
    "eyebrow": "Your Questions Answered",
    "title": "Frequently Asked Questions",
    "description": "Find answers to common questions about brake inspections, maintenance and repairs.",
    "defaultOpenId": "service-requirements",
    "items": [
      {
        "id": "service-requirements",
        "question": "When should I have my brakes inspected?",
        "answer": "Contact our team if you notice unusual braking noises, vibration, pulling to one side, a change in pedal feel or a brake warning light. If braking feels unsafe or performance is significantly reduced, stop driving as soon as it is safe and arrange professional assistance."
      },
      {
        "id": "scope",
        "question": "Can you check brake pads and discs?",
        "answer": "Enquire about an inspection of your brake pads, discs and other relevant components. We can explain their condition and discuss any repair or replacement requirements after the inspection."
      },
      {
        "id": "cost",
        "question": "How much do brake repairs cost?",
        "answer": "Costs depend on your vehicle, the parts required and the work involved. Some faults need inspection before a repair can be quoted. Our team can discuss the findings and the proposed work with you."
      },
      {
        "id": "appointment-length",
        "question": "How long will the appointment take?",
        "answer": "Appointment length depends on the inspection or service required, any faults found and parts availability. Contact our team to discuss the expected time for your vehicle and the agreed work."
      },
      {
        "id": "mot",
        "question": "Are the brakes checked during an MOT?",
        "answer": "An MOT includes an assessment of the braking system against the applicable inspection requirements. If an issue is identified, our team can discuss the findings and any further inspection or repair requirements."
      },
      {
        "id": "booking",
        "question": "How do I arrange a brake appointment?",
        "answer": "Call our team or use the contact page to discuss an appointment. Have your vehicle registration, the work you need or symptoms you have noticed, and your preferred date ready."
      }
    ]
  },
  "slug": "brakes",
  "metadata": {
    "title": "Brakes | A2Z MOT Testing",
    "description": "Brake inspections and repair enquiries at A2Z MOT Testing in Bishop’s Stortford."
  },
  "solutions": {
    "id": "service-solutions",
    "variant": "solutions",
    "eyebrow": "What We Can Help With",
    "title": "Complete Brake Maintenance & Repair Solutions",
    "description": "Explore our brake-related services designed to address common braking system wear, faults and maintenance requirements.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "Brake Pad Replacement",
        "description": "Brake pads gradually wear through everyday use. We can inspect their condition and discuss replacement when required.",
        "image": {
          "src": "/images/services/brakes/exposed-brake-assembly.jpg",
          "alt": "Exposed brake disc and caliper assembly in a wheel arch"
        },
        "href": "/contact-us"
      },
      {
        "title": "Brake Disc Replacement",
        "description": "Brake discs can develop wear, scoring or other damage. Enquire about brake disc inspection and replacement.",
        "image": {
          "src": "/images/mot/checks/drilled-brake-disc.webp",
          "alt": "Close-up of a drilled brake disc with the wheel removed"
        },
        "href": "/contact-us"
      },
      {
        "title": "Brake Inspection",
        "description": "Have your braking system checked if you notice unusual noises, vibrations or changes in braking performance.",
        "image": {
          "src": "/images/services/brakes/brake-disc-and-caliper.jpg",
          "alt": "Close-up of a vehicle brake disc and caliper"
        },
        "href": "/contact-us"
      },
      {
        "title": "Brake Caliper Repairs",
        "description": "Brake calipers are important components of the braking system. Enquire about inspection and repair requirements.",
        "image": {
          "src": "/images/services/brakes/red-brake-caliper.jpg",
          "alt": "Close-up of a red brake caliper behind an alloy wheel"
        },
        "href": "/contact-us"
      },
      {
        "title": "Brake Fluid Inspection & Replacement",
        "description": "Brake fluid condition is important to hydraulic braking performance. Discuss inspection and replacement requirements.",
        "image": {
          "src": "/images/services/engine-diagnostic-inspection.webp",
          "alt": "Close-up of a car engine bay during inspection"
        },
        "href": "/contact-us"
      },
      {
        "title": "Brake System Diagnostics",
        "description": "Brake warning lights and electronic braking faults may require further investigation and diagnostic checks.",
        "image": {
          "src": "/images/services/vehicle-diagnostic-tablet.webp",
          "alt": "Technician using a diagnostic tablet connected to a car"
        },
        "href": "/contact-us"
      }
    ]
  },
  "hero": {
    "variant": "centered",
    "eyebrow": "A2Z MOT Testing – Garage Services",
    "title": "Brakes in Bishop’s Stortford",
    "description": "Brake inspections and repair enquiries at A2Z MOT Testing in Bishop’s Stortford.",
    "background": {
      "src": "/images/services/brake-disc-and-caliper.webp",
      "alt": "Exposed brake disc and caliper with the wheel removed",
      "position": "center"
    },
    "preloadImage": true,
    "actions": [
      {
        "label": "Get in Touch",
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
    ]
  },
  "introduction": {
    "eyebrow": "Brakes",
    "title": "Give Your Braking System Attention",
    "paragraphs": [
      "Changes in braking feel, unusual noises or a brake warning light are reasons to have your vehicle checked. Brake inspections help identify wear and faults in the system.",
      "Tell our team about the symptoms you have noticed. We can discuss an inspection of relevant braking components, explain what requires attention and agree the work needed."
    ],
    "image": {
      "src": "/images/services/brake-disc-and-caliper.webp",
      "alt": "Brake disc and caliper exposed with the wheel removed",
      "width": 868,
      "height": 1300
    },
    "imageBadge": {
      "title": "Bishop’s Stortford",
      "description": "Independent Local Garage"
    },
    "callout": "Speak to our team about your vehicle’s requirements, the work involved and appointment availability.",
    "action": {
      "label": "Enquire About This Service →",
      "href": "/contact-us"
    },
    "background": "white",
    "variant": "about",
    "showImageAccent": false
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
} satisfies ServiceDetailData;
