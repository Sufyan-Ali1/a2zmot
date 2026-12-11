import type { ContactSectionProps } from "@/components/ContactSection/ContactSection.types";
import type { ContactInformationProps } from "@/components/ContactInformation/ContactInformation.types";
import type { GarageLocationProps } from "@/components/GarageLocation/GarageLocation.types";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";
import type { Metadata } from "next";

export const contactPageData = {
  "contact": {
    "eyebrow": "We're here to help",
    "title": "Let’s Talk About Your Vehicle",
    "description": "Whether you need to book an MOT test, discuss a vehicle repair or ask about our automotive services, contact our team and tell us how we can help.",
    "services": [
      {
        "title": "MOT & Vehicle Testing",
        "description": "Enquire about MOT testing requirements.",
        "icon": "inspection"
      },
      {
        "title": "Vehicle Servicing",
        "description": "Discuss routine vehicle maintenance.",
        "icon": "service"
      },
      {
        "title": "Vehicle Repairs",
        "description": "Get in touch about mechanical issues.",
        "icon": "repair"
      },
      {
        "title": "General Enquiries",
        "description": "Ask our team about available services.",
        "icon": "message"
      }
    ],
    "contact": {
      "phone": {
        "label": "01279 757 777",
        "href": "tel:01279757777"
      },
      "email": "a2zmottesting@gmail.com",
      "address": "Unit 2, Twyford Road, Bishop’s Stortford, CM23 3LJ"
    },
    "form": {
      "title": "Send Us an Enquiry",
      "description": "Fields marked with * are required so we can reply to your enquiry.",
      "subjects": [
        "MOT & Vehicle Testing",
        "Vehicle Servicing",
        "Vehicle Repairs",
        "General Enquiries"
      ]
    }
  },
  "information": {
    "eyebrow": "Contact Information",
    "title": "How Can You Reach Us?",
    "description": "Choose the most convenient way to contact A2Z MOT Testing. Whether you have a question about our services or need directions to our garage, we're happy to hear from you.",
    "cards": [
      {
        "title": "Call Us",
        "icon": "phone",
        "detail": "01279 757 777",
        "description": "Speak to our team about MOT testing, servicing, repairs or general enquiries.",
        "action": {
          "label": "Call Now",
          "href": "tel:01279757777"
        }
      },
      {
        "title": "Email Us",
        "icon": "email",
        "detail": "a2zmottesting@gmail.com",
        "description": "Send us your questions or service enquiries and get in touch with our team.",
        "action": {
          "label": "Send Email",
          "href": "mailto:a2zmottesting@gmail.com"
        }
      },
      {
        "title": "Visit Our Garage",
        "icon": "location",
        "detail": "Unit 2, Twyford Road, Bishop’s Stortford, CM23 3LJ",
        "description": "Find our garage in Bishop's Stortford and plan your visit.",
        "action": {
          "label": "Get Directions",
          "href": "https://www.google.com/maps/dir/?api=1&destination=Unit%202%2C%20Twyford%20Road%2C%20Bishop%E2%80%99s%20Stortford%2C%20CM23%203LJ",
          "external": true
        }
      },
      {
        "title": "Opening Hours",
        "icon": "clock",
        "detail": "Confirmed hours — call to verify",
        "description": "Check our garage opening times before planning your visit.",
        "action": {
          "label": "View Hours"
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
      }
    ]
  },
  "location": {
    "eyebrow": "Find A2Z MOT Testing",
    "title": "Visit Our Garage in Bishop’s Stortford",
    "description": "Looking for a local MOT testing centre or automotive garage? Find A2Z MOT Testing in Bishop's Stortford and plan your visit using the location details below.",
    "businessName": "A2Z MOT Testing",
    "address": "Unit 2, Twyford Road, Bishop’s Stortford, CM23 3LJ",
    "locationDetails": [
      {
        "label": "Town",
        "value": "Bishop's Stortford"
      },
      {
        "label": "County",
        "value": "Hertfordshire"
      },
      {
        "label": "Country",
        "value": "United Kingdom"
      }
    ],
    "directionsLabel": "Get Directions",
    "mapsLabel": "Open in Maps",
    "mapTitle": "Map showing A2Z MOT Testing on Twyford Road, Bishop’s Stortford"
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
    "activeHref": "/contact-us"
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
    "title": "Contact Us | A2Z MOT Testing",
    "description": "Contact A2Z MOT Testing in Bishop’s Stortford for MOT testing, vehicle servicing, repairs and general enquiries."
  }
} satisfies {
  contact: ContactSectionProps;
  information: ContactInformationProps;
  location: GarageLocationProps;
  navbar: NavbarProps;
  footer: FooterProps;
  metadata: Metadata;
};
