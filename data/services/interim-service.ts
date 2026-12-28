import { businessAddressLines, businessFacebookUrl, businessInstagramUrl } from "@/data/business";
import type { ServiceDetailData } from "./types";

export const interimServiceData = {
  "warnings": {
    "variant": "warnings",
    "background": "blue",
    "columns": 3,
    "eyebrow": "Know the Warning Signs",
    "title": "Interim Service: Signs to Discuss with Our Team",
    "description": "Changes in your vehicle’s condition or maintenance requirements can be reasons to get in touch. Discuss these signs with our team to arrange suitable checks.",
    "items": [
      {
        "title": "Mileage Between Services",
        "description": "Higher mileage can bring scheduled maintenance forward. Check your vehicle’s recommended intervals.",
        "icon": "gauge"
      },
      {
        "title": "Service Reminder",
        "description": "Discuss a service reminder with our team and have details of your last service ready.",
        "icon": "warning"
      },
      {
        "title": "Oil Level Changes",
        "description": "Unexpected oil consumption or visible leaks may need investigation alongside routine maintenance.",
        "icon": "droplet"
      }
    ]
  },
  "components": {
    "variant": "components",
    "eyebrow": "Understanding Interim Service",
    "title": "Interim Service: Key Components & Maintenance",
    "description": "Understanding the relevant components and maintenance requirements can help you discuss your vehicle’s needs and plan suitable care.",
    "image": {
      "src": "/images/services/engine-oil-refill.webp",
      "alt": "Fresh engine oil being poured into a vehicle"
    },
    "items": [
      {
        "title": "Engine Oil",
        "description": "The right engine oil supports lubrication during everyday use.",
        "icon": "droplet"
      },
      {
        "title": "Oil Filter",
        "description": "The oil filter helps remove contaminants from circulating engine oil.",
        "icon": "layers"
      },
      {
        "title": "Routine Checks",
        "description": "The agreed service scope can include checks appropriate to your vehicle and maintenance history.",
        "icon": "search"
      }
    ]
  },
  "process": {
    "variant": "cards",
    "emphasis": "all",
    "eyebrow": "Our Approach",
    "title": "How We Approach Interim Service",
    "description": "We follow a straightforward approach to discussing your interim service requirements and agreeing suitable work for your vehicle.",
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
    "title": "Interim Service with a Practical, Professional Approach",
    "description": "At A2Z MOT Testing, we help customers discuss interim service requirements, understand inspection findings and explore appropriate maintenance and repair options.",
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
      "src": "/images/services/mot-underbody-inspection.webp",
      "alt": "Technician inspecting the underside of a raised vehicle",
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
    "title": "Need Help with Interim Service?",
    "description": "Contact A2Z MOT Testing to discuss your interim service requirements and arrange a suitable appointment.",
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
      "src": "/images/services/full-service-engine-maintenance.webp",
      "alt": "Mechanic servicing a car with the bonnet open",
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
    "description": "Speak to A2Z MOT Testing in Bishop’s Stortford about your interim service and vehicle maintenance requirements.",
    "background": {
      "src": "/images/workshop/mechanics-car-repairs.webp",
      "alt": "Mechanics working on a car in a vehicle repair workshop",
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
    "description": "Find answers to common questions about interim service and arranging your visit.",
    "defaultOpenId": "service-requirements",
    "items": [
      {
        "id": "service-requirements",
        "question": "How do I know if my vehicle needs interim service?",
        "answer": "Check your vehicle’s maintenance schedule and service history, and tell our team about any symptoms or warning lights. We can discuss the appropriate service or inspection for your vehicle."
      },
      {
        "id": "scope",
        "question": "What is included in interim service?",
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
        "question": "How do I book interim service?",
        "answer": "Call our team or use the contact page to discuss an appointment. Have your vehicle registration, the work you need or symptoms you have noticed, and your preferred date ready."
      }
    ]
  },
  "slug": "interim-service",
  "metadata": {
    "title": "Interim Service | A2Z MOT Testing",
    "description": "Routine vehicle maintenance between full services at our Bishop’s Stortford garage."
  },
  "solutions": {
    "id": "service-solutions",
    "variant": "solutions",
    "eyebrow": "What We Can Help With",
    "title": "Routine Maintenance Between Full Services",
    "description": "Keep up with everyday vehicle care through servicing suited to your mileage and maintenance schedule.",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "Oil & Filter Maintenance",
        "description": "Discuss engine oil and filter replacement as part of an agreed interim service.",
        "image": {
          "src": "/images/services/engine-oil-refill.webp",
          "alt": "Fresh engine oil being poured into a vehicle"
        },
        "href": "/contact-us"
      },
      {
        "title": "Fluid & Condition Checks",
        "description": "Enquire about fluid levels and routine condition checks appropriate for your vehicle.",
        "image": {
          "src": "/images/services/interim-service-oil-dipstick.webp",
          "alt": "Mechanic checking an engine oil dipstick"
        },
        "href": "/contact-us"
      },
      {
        "title": "Maintenance Advice",
        "description": "Discuss any concerns and the maintenance due before your next full service.",
        "image": {
          "src": "/images/workshop/mechanic-engine-inspection.png",
          "alt": "Mechanic checking an engine with the bonnet open"
        },
        "href": "/contact-us"
      }
    ]
  },
  "hero": {
    "variant": "centered",
    "eyebrow": "A2Z MOT Testing – Garage Services",
    "title": "Interim Service in Bishop’s Stortford",
    "description": "Routine vehicle maintenance between full services at our Bishop’s Stortford garage.",
    "background": {
      "src": "/images/services/interim-service-oil-dipstick.webp",
      "alt": "Mechanic checking the oil dipstick in a car engine",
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
    "eyebrow": "Interim Service",
    "title": "Stay on Top of Everyday Maintenance",
    "paragraphs": [
      "An interim service can help you keep up with routine maintenance between more comprehensive services. Your vehicle’s recommended schedule, mileage and use help determine when maintenance is due.",
      "Tell our team about your service history and current mileage. We can discuss suitable oil and filter changes and maintenance checks, explain what is included and arrange an appointment."
    ],
    "image": {
      "src": "/images/services/interim-service-oil-dipstick.webp",
      "alt": "Mechanic checking an engine oil dipstick",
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
