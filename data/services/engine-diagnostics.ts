import { businessAddressLines, businessFacebookUrl, businessInstagramUrl } from "@/data/business";
import type { ServiceDetailData } from "./types";

export const engineDiagnosticsData = {
  "warnings": {
    "variant": "warnings",
    "background": "blue",
    "columns": 3,
    "eyebrow": "Know the Warning Signs",
    "title": "Engine Diagnostics: Signs to Discuss with Our Team",
    "description": "Changes in your vehicle’s condition or maintenance requirements can be reasons to get in touch. Discuss these signs with our team to arrange suitable checks.",
    "items": [
      {
        "title": "Engine Warning Light",
        "description": "An engine warning light can have several causes and should be investigated.",
        "icon": "warning"
      },
      {
        "title": "Rough Running",
        "description": "Uneven idling or changes in engine operation can help guide diagnostic checks.",
        "icon": "vibration"
      },
      {
        "title": "Reduced Performance",
        "description": "Changes in acceleration or starting may indicate an issue requiring investigation.",
        "icon": "gauge"
      }
    ]
  },
  "components": {
    "variant": "components",
    "eyebrow": "Understanding Engine Diagnostics",
    "title": "Engine Diagnostics: Key Components & Maintenance",
    "description": "Understanding the relevant components and maintenance requirements can help you discuss your vehicle’s needs and plan suitable care.",
    "image": {
      "src": "/images/services/engine-diagnostic-inspection.webp",
      "alt": "Close-up of a car engine bay during inspection"
    },
    "items": [
      {
        "title": "Engine Management",
        "description": "The engine control system uses sensor information to manage engine operation.",
        "icon": "layers"
      },
      {
        "title": "Sensors & Connections",
        "description": "Sensors and electrical connections form part of the information path used by the engine control system.",
        "icon": "gauge"
      },
      {
        "title": "Diagnostic Checks",
        "description": "Fault information and supporting checks help investigate the symptoms reported.",
        "icon": "search"
      }
    ]
  },
  "process": {
    "variant": "cards",
    "emphasis": "all",
    "eyebrow": "Our Approach",
    "title": "How We Approach Engine Diagnostics",
    "description": "We follow a straightforward approach to discussing your engine diagnostics requirements and agreeing suitable work for your vehicle.",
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
    "title": "Engine Diagnostics with a Practical, Professional Approach",
    "description": "At A2Z MOT Testing, we help customers discuss engine diagnostics requirements, understand inspection findings and explore appropriate maintenance and repair options.",
    "image": {
      "src": "/images/workshop/mechanic-engine-inspection.png",
      "alt": "Mechanic checking an engine with the bonnet open"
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
    "title": "Need Help with Engine Diagnostics?",
    "description": "Contact A2Z MOT Testing to discuss your engine diagnostics requirements and arrange a suitable appointment.",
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
      "src": "/images/services/vehicle-diagnostic-tablet.webp",
      "alt": "Diagnostic tablet connected to a car",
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
        "title": "General Vehicle Repairs",
        "description": "Mechanical repair enquiries for cars and light vehicles.",
        "image": {
          "src": "/images/workshop/mechanics-car-repairs.webp",
          "alt": "Mechanics working on a car in a repair workshop"
        },
        "href": "/services#garage-services"
      },
      {
        "title": "Brake Services",
        "description": "Brake inspections and repair enquiries for your vehicle.",
        "image": {
          "src": "/images/services/brake-disc-and-caliper.webp",
          "alt": "Brake disc and caliper exposed with the wheel removed"
        },
        "href": "/services/brakes"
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
    "description": "Speak to A2Z MOT Testing in Bishop’s Stortford about your engine diagnostics and vehicle maintenance requirements.",
    "background": {
      "src": "/images/services/full-service-engine-maintenance.webp",
      "alt": "Mechanic servicing a car with the bonnet open",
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
    "description": "Find answers to common questions about engine diagnostics and arranging your visit.",
    "defaultOpenId": "service-requirements",
    "items": [
      {
        "id": "service-requirements",
        "question": "How do I know if my vehicle needs engine diagnostics?",
        "answer": "Check your vehicle’s maintenance schedule and service history, and tell our team about any symptoms or warning lights. We can discuss the appropriate service or inspection for your vehicle."
      },
      {
        "id": "scope",
        "question": "What is included in engine diagnostics?",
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
        "question": "How do I book engine diagnostics?",
        "answer": "Call our team or use the contact page to discuss an appointment. Have your vehicle registration, the work you need or symptoms you have noticed, and your preferred date ready."
      }
    ]
  },
  "slug": "engine-diagnostics",
  "metadata": {
    "title": "Engine Diagnostics | A2Z MOT Testing",
    "description": "Investigate engine warning lights and performance concerns with our Bishop’s Stortford team."
  },
  "solutions": {
    "id": "service-solutions",
    "variant": "solutions",
    "eyebrow": "What We Can Help With",
    "title": "Engine Fault Investigation & Performance Checks",
    "description": "Discuss diagnostic support for engine warning lights, running concerns and changes in performance.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "Engine Warning Lights",
        "description": "Investigate engine warning lights using diagnostic information and relevant checks.",
        "image": {
          "src": "/images/services/vehicle-diagnostic-tablet.webp",
          "alt": "Technician using a diagnostic tablet connected to a car"
        },
        "href": "/contact-us"
      },
      {
        "title": "Running & Performance Issues",
        "description": "Discuss rough running, starting problems or changes in acceleration with our team.",
        "image": {
          "src": "/images/services/engine-diagnostic-inspection.webp",
          "alt": "Close-up of a car engine bay during inspection"
        },
        "href": "/contact-us"
      },
      {
        "title": "Repair Recommendations",
        "description": "Review the findings and discuss any further checks or repairs required.",
        "image": {
          "src": "/images/workshop/mercedes-engine-diagnostic-check.webp",
          "alt": "Technician carrying out checks in a Mercedes-Benz engine bay"
        },
        "href": "/contact-us"
      }
    ]
  },
  "hero": {
    "variant": "centered",
    "eyebrow": "A2Z MOT Testing – Garage Services",
    "title": "Engine Diagnostics in Bishop’s Stortford",
    "description": "Investigate engine warning lights and performance concerns with our Bishop’s Stortford team.",
    "background": {
      "src": "/images/workshop/mercedes-engine-diagnostic-check.webp",
      "alt": "Technician carrying out checks in a Mercedes-Benz engine bay",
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
    "eyebrow": "Engine Diagnostics",
    "title": "Find the Cause of Engine Problems",
    "paragraphs": [
      "Poor performance, rough running and engine warning lights can point to a range of faults. At A2Z MOT Testing, we discuss the symptoms and suitable diagnostic checks to help investigate the cause.",
      "Let us know when the issue occurs and whether you have noticed changes in starting, acceleration or fuel use. We can explain the findings and discuss the next steps before repair work is agreed."
    ],
    "image": {
      "src": "/images/workshop/mercedes-engine-diagnostic-check.webp",
      "alt": "Technician carrying out checks in a Mercedes-Benz engine bay",
      "width": 1880,
      "height": 1253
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
