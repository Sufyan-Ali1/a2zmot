import { businessAddressLines } from "@/data/business";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { ImageTextSectionProps } from "@/components/ImageTextSection/ImageTextSection.types";
import type { ValuesSectionProps } from "@/components/ValuesSection/ValuesSection";
import type { ServicesSectionProps } from "@/components/ServicesSection/ServicesSection.types";
import type { ProcessSectionProps } from "@/components/ProcessSection/ProcessSection";
import type { WhyChooseSectionProps } from "@/components/WhyChooseSection/WhyChooseSection";
import type { FaqSectionProps } from "@/components/FaqSection/FaqSection.types";
import type { GallerySectionProps } from "@/components/GallerySection/GallerySection";
import type { ReviewsSectionProps } from "@/components/ReviewsSection/ReviewsSection";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";
import type { Metadata } from "next";

export const aboutData = {
  "hero": {
    "variant": "centered",
    "eyebrow": "About A2Z MOT Testing",
    "title": "Your Local Garage. Here for You.",
    "description": "Independent MOT testing and vehicle care in Bishop’s Stortford, with a focus on reliable workmanship, clear advice and friendly service.",
    "background": {
      "src": "/images/workshop/a2z-garage-entrance-wide.jpg",
      "alt": "Entrance to the A2Z MOT Testing garage",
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
    "eyebrow": "Who We Are",
    "title": "Getting to Know A2Z MOT Testing",
    "paragraphs": [
      "A2Z MOT Testing is an independent automotive garage based in Bishop’s Stortford, Hertfordshire. We provide MOT testing and automotive services for motorists looking for a local garage to discuss their vehicle requirements.",
      "Our focus is on providing a practical place for customers to access vehicle inspections, maintenance and repair services. From routine vehicle requirements to investigating mechanical issues, our team is here to discuss the services available for your vehicle."
    ],
    "image": {
      "src": "/images/workshop/a2z-garage-entrance.webp",
      "alt": "A2Z MOT Testing garage entrance with MOT signs and a car inside the testing bay",
      "width": 750,
      "height": 750
    },
    "imageBadge": {
      "title": "Bishop’s Stortford",
      "description": "Independent Local Garage"
    },
    "callout": "We aim to make automotive servicing and vehicle maintenance straightforward, accessible and convenient for our customers.",
    "action": {
      "label": "Discover Our Services →",
      "href": "/services"
    },
    "background": "white",
    "variant": "about",
    "showImageAccent": false
  },
  "purpose": {
    "eyebrow": "Our Purpose & Direction",
    "title": "What We Aim to Achieve",
    "description": "Our goal is to provide accessible automotive services and build lasting relationships with motorists through clear communication and practical vehicle care.",
    "background": "blue",
    "columns": 3,
    "note": "Every interaction is an opportunity to provide helpful automotive support and build customer confidence.",
    "items": [
      {
        "title": "Quality Automotive Services",
        "description": "Deliver automotive services with attention to detail, appropriate equipment and a focus on vehicle condition and safety.",
        "icon": "shield"
      },
      {
        "title": "Customer Confidence",
        "description": "Help customers understand their vehicle requirements through clear communication and straightforward service information.",
        "icon": "handshake"
      },
      {
        "title": "Continuous Improvement",
        "description": "Continue developing our automotive capabilities, workshop processes and customer experience as the business grows.",
        "icon": "growth"
      }
    ]
  },
  "values": {
    "eyebrow": "What Guides Our Work",
    "title": "The Values Behind Our Approach",
    "description": "Our approach is guided by practical values that shape how we work with customers and approach automotive services.",
    "items": [
      {
        "title": "Transparency",
        "description": "Clear communication about vehicle requirements, service options and work being discussed.",
        "icon": "eye"
      },
      {
        "title": "Professional Approach",
        "description": "Taking a careful and considered approach to vehicle inspections, servicing and repairs.",
        "icon": "team"
      },
      {
        "title": "Customer Focus",
        "description": "Understanding individual vehicle requirements and helping customers find appropriate services.",
        "icon": "customer"
      },
      {
        "title": "Attention to Detail",
        "description": "Paying attention to vehicle condition and the details involved in automotive maintenance.",
        "icon": "checklist"
      }
    ]
  },
  "services": {
    "id": "about-services",
    "eyebrow": "What We Do",
    "title": "Automotive Services Available at A2Z",
    "description": "From MOT testing to vehicle maintenance and diagnostics, explore the automotive services available at A2Z MOT Testing.",
    "background": "blue",
    "detailLabel": "Explore More",
    "items": [
      {
        "title": "MOT Testing",
        "description": "Vehicle MOT testing to assess roadworthiness and identify items requiring attention.",
        "image": {
          "src": "/images/services/mot-underbody-inspection.webp",
          "alt": "Technician inspecting a raised vehicle"
        },
        "href": "/mot-test-center"
      },
      {
        "title": "Vehicle Servicing",
        "description": "Routine vehicle maintenance to help maintain vehicle condition and performance.",
        "image": {
          "src": "/images/services/full-service-engine-maintenance.webp",
          "alt": "Vehicle engine undergoing a service"
        },
        "href": "/services#garage-services"
      },
      {
        "title": "Vehicle Repairs",
        "description": "Automotive repair enquiries for mechanical issues and vehicle faults.",
        "image": {
          "src": "/images/workshop/suv-on-inspection-lift.png",
          "alt": "Mechanic working on a vehicle in a workshop"
        },
        "href": "/services#garage-services"
      },
      {
        "title": "Vehicle Diagnostics",
        "description": "Diagnostic checks to investigate dashboard warning lights and vehicle faults.",
        "image": {
          "src": "/images/services/engine-diagnostic-inspection.webp",
          "alt": "Technician investigating an engine fault"
        },
        "href": "/services#garage-services"
      },
      {
        "title": "Tyres & Wheel Services",
        "description": "Tyre-related services and wheel balancing enquiries for your vehicle.",
        "image": {
          "src": "/images/mot/technician-raised-vehicle-inspection.jpg",
          "alt": "Wheels and underside of a vehicle during inspection"
        },
        "href": "/services#garage-services"
      },
      {
        "title": "Fleet Services",
        "description": "Automotive support enquiries for businesses managing multiple vehicles.",
        "image": {
          "src": "/images/services/interim-service-oil-dipstick.webp",
          "alt": "Routine maintenance checks on a vehicle"
        },
        "href": "/fleet-services"
      }
    ]
  },
  "process": {
    "eyebrow": "How We Work",
    "title": "A Straightforward Approach to Vehicle Care",
    "description": "From your first enquiry to the completion of the agreed work, we aim to keep the process clear and straightforward.",
    "variant": "cards",
    "emphasis": "all",
    "steps": [
      {
        "title": "Get in Touch",
        "description": "Contact our team and explain your vehicle requirements or the issue you are experiencing.",
        "icon": "phone"
      },
      {
        "title": "Discuss Your Requirements",
        "description": "We discuss your enquiry and the appropriate service or inspection required for your vehicle.",
        "icon": "message"
      },
      {
        "title": "Vehicle Inspection or Service",
        "description": "Your vehicle receives the agreed inspection, maintenance or repair work.",
        "icon": "inspection"
      },
      {
        "title": "Completion & Next Steps",
        "description": "Once the agreed work is completed, we explain any relevant findings or further requirements.",
        "icon": "clipboard"
      }
    ]
  },
  "whyChoose": {
    "eyebrow": "Why Choose A2Z",
    "title": "Your Local Garage for MOT & Automotive Services",
    "description": "Choosing a local garage is about finding the right automotive services and being able to discuss your vehicle requirements with the team. A2Z MOT Testing provides a range of automotive services in Bishop’s Stortford.",
    "variant": "compact",
    "image": {
      "src": "/images/workshop/a2z-garage-entrance.webp",
      "alt": "A2Z MOT Testing garage entrance with MOT signs and a car inside the testing bay"
    },
    "items": [
      {
        "title": "Local Automotive Centre",
        "description": "Conveniently located in Bishop’s Stortford.",
        "icon": "location"
      },
      {
        "title": "MOT Testing",
        "description": "Enquire about vehicle MOT inspections.",
        "icon": "shield"
      },
      {
        "title": "Range of Services",
        "description": "Explore our available automotive services.",
        "icon": "car"
      },
      {
        "title": "Diagnostic Support",
        "description": "Discuss vehicle warning lights and mechanical faults.",
        "icon": "diagnostics"
      },
      {
        "title": "Clear Communication",
        "description": "Understand the work and requirements being discussed.",
        "icon": "message"
      },
      {
        "title": "Business Fleet Enquiries",
        "description": "Contact us about automotive support for multiple vehicles.",
        "icon": "truck"
      }
    ]
  },
  "bookingCta": {
    "variant": "banner",
    "headingLevel": "h2",
    "title": "Let’s Look After Your Vehicle",
    "description": "Speak to our team about an MOT, a service or a repair. We’ll help you arrange a suitable appointment.",
    "actions": [
      {
        "label": "Arrange an Appointment",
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
    "eyebrow": "A Little More About Us",
    "title": "Frequently Asked Questions",
    "description": "Find out more about our garage, the services we offer and how to plan your visit.",
    "defaultOpenId": "location",
    "items": [
      {
        "id": "location",
        "question": "Where is A2Z MOT Testing based?",
        "answer": "Our garage is at A2Z MOT Testing LTD, Twyford Industrial Estate, Unit 2 Twyford Rd, Bishop's Stortford CM23 3LJ, United Kingdom. Visit our contact page for location details and directions, or call our team for help finding us."
      },
      {
        "id": "services",
        "question": "What does your garage do?",
        "answer": "We provide MOT testing, vehicle servicing, diagnostics and repairs. Our services include brakes, suspension, tyres, batteries, and clutch and gearbox work. Tell us what your vehicle needs so we can discuss suitable options."
      },
      {
        "id": "booking",
        "question": "How do I arrange an appointment?",
        "answer": "Call 01279 757 777 or email a2zmottesting@gmail.com to discuss availability. Please have your vehicle registration, the work you need and your preferred date ready when you get in touch."
      },
      {
        "id": "advice",
        "question": "Can you help if I don’t know what is wrong with my car?",
        "answer": "Yes. Describe any symptoms, unusual noises or warning lights to our team. We can discuss an inspection or diagnostic appointment to help identify the issue and explain the next steps."
      },
      {
        "id": "fleet",
        "question": "Do you look after business vehicles?",
        "answer": "We offer MOT and maintenance support for business fleets. Contact us with your vehicle types, fleet size and maintenance needs to discuss suitable arrangements and availability."
      },
      {
        "id": "hours",
        "question": "When is the garage open?",
        "answer": "We are open Monday to Friday, 8am to 6pm, and Saturday, 8am to 2pm. We are closed on Sundays. Please contact us to confirm appointment availability and opening arrangements around bank holidays."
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
        "title": "Garage Exterior & Workshop",
        "image": {
          "src": "/images/workshop/a2z-garage-entrance.webp",
          "alt": "A2Z MOT Testing garage entrance and MOT signs"
        }
      },
      {
        "title": "MOT Inspection Ramps",
        "image": {
          "src": "/images/gallery/classic-mercedes-inspection-ramp.jpg",
          "alt": "Classic Mercedes-Benz on a workshop inspection ramp"
        }
      },
      {
        "title": "Vehicle Inspections",
        "image": {
          "src": "/images/mot/technician-underbody-work-light.webp",
          "alt": "Technician inspecting a vehicle underside with a work light"
        }
      },
      {
        "title": "Diagnostic Equipment",
        "image": {
          "src": "/images/services/vehicle-diagnostic-tablet.webp",
          "alt": "Technician operating a diagnostic tablet inside a car"
        }
      },
      {
        "title": "Servicing & Maintenance",
        "image": {
          "src": "/images/services/full-service-engine-maintenance.webp",
          "alt": "Mechanic working in the engine bay of a car"
        }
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
    "activeHref": "/about-us"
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
    "title": "About Us | A2Z MOT Testing",
    "description": "Get to know A2Z MOT Testing, your independent garage in Bishop’s Stortford for MOT testing, vehicle servicing, diagnostics and repairs."
  }
} satisfies {
  hero: HeroProps;
  introduction: ImageTextSectionProps;
  purpose: ValuesSectionProps;
  values: ValuesSectionProps;
  services: ServicesSectionProps;
  process: ProcessSectionProps;
  whyChoose: WhyChooseSectionProps;
  bookingCta: HeroProps;
  faq: FaqSectionProps;
  gallery: GallerySectionProps;
  reviews: ReviewsSectionProps;
  navbar: NavbarProps;
  footer: FooterProps;
  metadata: Metadata;
};
