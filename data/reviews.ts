import type { Metadata } from "next";
import type { HeroProps } from "@/components/Hero/Hero.types";
import type { ReviewsGridProps } from "@/components/ReviewsGrid/ReviewsGrid.types";
import type { NavbarProps } from "@/components/Navbar/Navbar.types";
import type { FooterProps } from "@/components/Footer/Footer.types";

export const reviewsPageData = {
  "metadata": {
    "title": "Customer Reviews | A2Z MOT Testing",
    "description": "Customer feedback on MOT testing, vehicle servicing and repairs at A2Z MOT Testing in Bishop’s Stortford."
  },
  "hero": {
    "eyebrow": "A2Z MOT Testing – Customer Feedback",
    "title": "Customer Reviews",
    "description": "Your feedback matters to us. Discover what our customers say about our vehicle maintenance, MOT testing and repair services in Bishop's Stortford.",
    "actions": [
      {
        "label": "Explore our service",
        "href": "/services",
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
      "Routine Vehicle Maintenance",
      "Engine Diagnostics",
      "General Repairs"
    ]
  },
  "reviews": {
    "label": "Customer reviews",
    "emptyMessage": "Customer reviews will appear here when available.",
    "items": [
      {
        "name": "Google Review Slot 1",
        "text": "Connect your verified A2Z MOT Testing Google Business Profile to display genuine customer reviews, ratings, and review dates here.",
        "id": "review-slot-1",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 2",
        "text": "Genuine motorist feedback from Bishop’s Stortford appears here once linked to your live Google Reviews feed.",
        "id": "review-slot-2",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 3",
        "text": "Display authentic customer testimonials for MOT testing, servicing, and repairs without fabricated ratings.",
        "id": "review-slot-3",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 1",
        "text": "Connect your verified A2Z MOT Testing Google Business Profile to display genuine customer reviews, ratings, and review dates here.",
        "id": "review-slot-4",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 2",
        "text": "Genuine motorist feedback from Bishop’s Stortford appears here once linked to your live Google Reviews feed.",
        "id": "review-slot-5",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 3",
        "text": "Display authentic customer testimonials for MOT testing, servicing, and repairs without fabricated ratings.",
        "id": "review-slot-6",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 1",
        "text": "Connect your verified A2Z MOT Testing Google Business Profile to display genuine customer reviews, ratings, and review dates here.",
        "id": "review-slot-7",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 2",
        "text": "Genuine motorist feedback from Bishop’s Stortford appears here once linked to your live Google Reviews feed.",
        "id": "review-slot-8",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 3",
        "text": "Display authentic customer testimonials for MOT testing, servicing, and repairs without fabricated ratings.",
        "id": "review-slot-9",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 1",
        "text": "Connect your verified A2Z MOT Testing Google Business Profile to display genuine customer reviews, ratings, and review dates here.",
        "id": "review-slot-10",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 2",
        "text": "Genuine motorist feedback from Bishop’s Stortford appears here once linked to your live Google Reviews feed.",
        "id": "review-slot-11",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      },
      {
        "name": "Google Review Slot 3",
        "text": "Display authentic customer testimonials for MOT testing, servicing, and repairs without fabricated ratings.",
        "id": "review-slot-12",
        "avatar": "G",
        "subtitle": "Google Business Profile · Review placeholder",
        "status": "Verified Review Feed Ready"
      }
    ]
  },
  "bookingCta": {
    "variant": "centered",
    "headingLevel": "h2",
    "title": "Keep Your Vehicle Roadworthy with A2Z",
    "description": "Arrange your MOT appointment today and let our team help you with your vehicle inspection.",
    "background": {
      "src": "/images/workshop/suv-on-inspection-lift.png",
      "alt": "Mechanic working on a vehicle in a workshop",
      "position": "center"
    },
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
    "activeHref": "/reviews"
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
  }
} satisfies {
  metadata: Metadata;
  hero: HeroProps;
  reviews: ReviewsGridProps;
  bookingCta: HeroProps;
  navbar: NavbarProps;
  footer: FooterProps;
};
