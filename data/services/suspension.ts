import { businessAddressLines, businessFacebookUrl, businessInstagramUrl } from "@/data/business";
import type { ServiceDetailData } from "./types";

export const suspensionData = {
  "warnings": {
    "variant": "warnings",
    "background": "blue",
    "columns": 3,
    "eyebrow": "Know the Warning Signs",
    "title": "Suspension: Signs to Discuss with Our Team",
    "description": "Changes in your vehicle’s condition or maintenance requirements can be reasons to get in touch. Discuss these signs with our team to arrange suitable checks.",
    "items": [
      {
        "title": "Knocking Sounds",
        "description": "Knocking or clunking over uneven surfaces can be a reason to inspect suspension components.",
        "icon": "noise"
      },
      {
        "title": "Changes in Handling",
        "description": "A change in ride comfort or handling should be investigated.",
        "icon": "direction"
      },
      {
        "title": "Uneven Tyre Wear",
        "description": "Uneven wear can have several causes and may warrant suspension and wheel-related checks.",
        "icon": "search"
      }
    ]
  },
  "components": {
    "variant": "components",
    "eyebrow": "Understanding Suspension",
    "title": "Suspension: Key Components & Maintenance",
    "description": "Understanding the relevant components and maintenance requirements can help you discuss your vehicle’s needs and plan suitable care.",
    "image": {
      "src": "/images/mot/checks/yellow-suspension-spring.webp",
      "alt": "Close-up of a yellow suspension spring and shock absorber"
    },
    "items": [
      {
        "title": "Springs",
        "description": "Suspension springs support the vehicle and respond to changes in the road surface.",
        "icon": "layers"
      },
      {
        "title": "Dampers",
        "description": "Dampers help control the movement of the suspension springs.",
        "icon": "pressure"
      },
      {
        "title": "Joints & Bushes",
        "description": "Joints and bushes allow controlled movement between suspension components.",
        "icon": "disc"
      }
    ]
  },
  "process": {
    "variant": "cards",
    "emphasis": "all",
    "eyebrow": "Our Approach",
    "title": "How We Approach Suspension",
    "description": "We follow a straightforward approach to discussing your suspension requirements and agreeing suitable work for your vehicle.",
    "steps": [
      {
        "title": "Initial Enquiry",
        "description": "Tell us about your vehicle, maintenance history and any concerns you have noticed.",
        "icon": "phone"
      },
      {
        "title": "Discuss Checks & Requirements",
        "description": "Discuss the service scope or arrange appropriate checks to understand your vehicle’s requirements.",
        "icon": "search"
      },
      {
        "title": "Findings & Recommendations",
        "description": "We explain the inspection findings and discuss the appropriate repair or replacement requirements.",
        "icon": "clipboard"
      },
      {
        "title": "Agreed Vehicle Work",
        "description": "Once the work has been agreed, the relevant maintenance or repairs are carried out.",
        "icon": "repair"
      }
    ]
  },
  "whyChoose": {
    "variant": "stacked",
    "eyebrow": "Why Choose A2Z",
    "title": "Suspension with a Practical, Professional Approach",
    "description": "At A2Z MOT Testing, we help customers discuss suspension requirements, understand inspection findings and explore appropriate maintenance and repair options.",
    "image": {
      "src": "/images/mot/technician-wheel-arch-inspection.webp",
      "alt": "Technician inspecting a raised car with its wheel removed"
    },
    "items": [
      {
        "title": "Practical Vehicle Knowledge",
        "description": "Discuss common vehicle issues and relevant maintenance requirements.",
        "icon": "disc"
      },
      {
        "title": "Component Inspection",
        "description": "Discuss the condition of the relevant vehicle components.",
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
        "description": "Access vehicle service enquiries in Bishop's Stortford.",
        "icon": "location"
      }
    ]
  },
  "roadworthiness": {
    "variant": "feature",
    "background": "blue",
    "showImageAccent": false,
    "eyebrow": "Vehicle Care & Roadworthiness",
    "title": "Vehicle Condition and Your MOT",
    "paragraphs": [
      "Keeping up with vehicle maintenance helps you stay aware of your vehicle’s condition. MOT testing is a separate inspection that assesses specified aspects of roadworthiness at the time of the test.",
      "If an issue is identified during an MOT test, further inspection or repairs may be required. Our team can discuss the findings and appropriate next steps."
    ],
    "image": {
      "src": "/images/mot/technician-underbody-work-light.webp",
      "alt": "Technician examining a vehicle underside with a work light",
      "width": 1880,
      "height": 1253
    },
    "action": {
      "label": "Explore Our MOT Testing Service →",
      "href": "/mot-test-center"
    }
  },
  "bookingCta": {
    "variant": "centered",
    "headingLevel": "h2",
    "title": "Need Help with Suspension?",
    "description": "Contact A2Z MOT Testing to discuss your suspension requirements and arrange a suitable appointment.",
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
    ],
    "background": {
      "src": "/images/services/technician-suspension-inspection.webp",
      "alt": "Mechanic inspecting suspension components beneath a raised vehicle",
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
      "Keep Your Vehicle",
      "Ready for the Road"
    ],
    "description": "Speak to A2Z MOT Testing in Bishop’s Stortford about your suspension and vehicle maintenance requirements.",
    "background": {
      "src": "/images/mot/checks/yellow-suspension-spring.webp",
      "alt": "Close-up of a yellow suspension spring and shock absorber",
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
    "description": "Find answers to common questions about suspension and arranging your visit.",
    "defaultOpenId": "service-requirements",
    "items": [
      {
        "id": "service-requirements",
        "question": "How do I know if my vehicle needs suspension?",
        "answer": "Check your vehicle’s maintenance schedule and service history, and tell our team about any symptoms or warning lights. We can discuss the appropriate service or inspection for your vehicle."
      },
      {
        "id": "scope",
        "question": "What is included in suspension?",
        "answer": "The scope depends on your vehicle and the work required. Contact us with your registration and requirements so we can explain the checks or maintenance involved before you book."
      },
      {
        "id": "cost",
        "question": "Can I discuss the cost before work begins?",
        "answer": "Costs depend on your vehicle, the parts required and the work involved. Some faults need inspection before a repair can be quoted. Our team can discuss the findings and the proposed work with you."
      },
      {
        "id": "appointment-length",
        "question": "How long will the appointment take?",
        "answer": "Appointment length depends on the inspection or service required, any faults found and parts availability. Contact our team to discuss the expected time for your vehicle and the agreed work."
      },
      {
        "id": "mot",
        "question": "Can I arrange this alongside an MOT?",
        "answer": "Let our team know you would like an MOT as well when booking. We can discuss your vehicle’s needs and confirm appointment availability for the work requested."
      },
      {
        "id": "booking",
        "question": "How do I book suspension?",
        "answer": "Call our team or use the contact page to discuss an appointment. Have your vehicle registration, the work you need or symptoms you have noticed, and your preferred date ready."
      }
    ]
  },
  "slug": "suspension",
  "metadata": {
    "title": "Suspension | A2Z MOT Testing",
    "description": "Suspension inspections and repairs to address handling concerns and unusual noises in Bishop’s Stortford."
  },
  "solutions": {
    "id": "service-solutions",
    "variant": "solutions",
    "eyebrow": "What We Can Help With",
    "title": "Suspension Inspection & Repair Solutions",
    "description": "Discuss inspection and repair requirements for ride comfort, handling and suspension wear.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "Suspension Inspection",
        "description": "Have relevant suspension components checked for wear, damage or movement.",
        "image": {
          "src": "/images/services/technician-suspension-inspection.webp",
          "alt": "Technician inspecting suspension and steering components with a work light"
        },
        "href": "/contact-us"
      },
      {
        "title": "Noise & Handling Investigation",
        "description": "Discuss knocking sounds, uneven tyre wear or changes in how your vehicle handles.",
        "image": {
          "src": "/images/mot/technician-wheel-arch-inspection.webp",
          "alt": "Technician inspecting a raised car with its wheel removed"
        },
        "href": "/contact-us"
      },
      {
        "title": "Component Replacement",
        "description": "Enquire about replacing worn components once inspection findings are available.",
        "image": {
          "src": "/images/mot/checks/yellow-suspension-spring.webp",
          "alt": "Close-up of a yellow suspension spring and shock absorber"
        },
        "href": "/contact-us"
      }
    ]
  },
  "hero": {
    "variant": "centered",
    "eyebrow": "A2Z MOT Testing – Garage Services",
    "title": "Suspension in Bishop’s Stortford",
    "description": "Suspension inspections and repairs to address handling concerns and unusual noises in Bishop’s Stortford.",
    "background": {
      "src": "/images/services/technician-suspension-inspection.webp",
      "alt": "Mechanic inspecting suspension components beneath a raised vehicle",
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
    "eyebrow": "Suspension",
    "title": "Care for Your Vehicle’s Ride and Handling",
    "paragraphs": [
      "Suspension components help manage how your vehicle rides and responds to the road. Knocking sounds, uneven tyre wear or changes in handling can be reasons to arrange an inspection.",
      "Our team can discuss the symptoms and inspect relevant components for wear or damage. We explain the findings and discuss suitable repairs before work is agreed."
    ],
    "image": {
      "src": "/images/services/technician-suspension-inspection.webp",
      "alt": "Technician inspecting suspension and steering components with a work light",
      "width": 867,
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
