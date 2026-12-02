// Built by @frenkiofficial — https://github.com/frenkiofficial
// All demo content lives in this single object. app.js only reads SOCIAL_PROOF_DATA.
const SOCIAL_PROOF_DATA = {
  testimonials: [
    {
      id: "t1",
      name: "Maya Chen",
      business: "Luna Boutique",
      role: "Owner, fashion retail",
      rating: 5,
      result: "Enquiries up 38% in 6 weeks",
      quote: "Our Instagram finally looks like a real brand. Three posts a week, every week, and I did not have to write a single caption myself.",
      platform: "website",
      date: "2026-11-18"
    },
    {
      id: "t2",
      name: "Daniel Okafor",
      business: "BrightSmile Dental",
      role: "Practice manager",
      rating: 5,
      result: "Reply time cut from 3 hours to under 1 minute",
      quote: "Patients message us on WhatsApp at 9pm and get an answer straight away. We stopped losing bookings to the clinic down the road.",
      platform: "google",
      date: "2026-11-22"
    },
    {
      id: "t3",
      name: "Sarah Lindqvist",
      business: "Northwind Fitness",
      role: "Founder",
      rating: 4,
      result: "12 new memberships from the new landing page",
      quote: "The landing page is clean and fast, and people actually finish the signup form now. I wish we had done it a year earlier.",
      platform: "website",
      date: "2026-11-25"
    },
    {
      id: "t4",
      name: "Tom Alvarez",
      business: "Alvarez Coffee Roasters",
      role: "Owner",
      rating: 5,
      result: "Online orders doubled in 2 months",
      quote: "They rebuilt our store, tidied 200 products, and set up order updates on WhatsApp. My mornings are quiet for the first time in years.",
      platform: "instagram",
      date: "2026-11-28"
    },
    {
      id: "t5",
      name: "Priya Nair",
      business: "Bloom & Co. Florist",
      role: "Owner",
      rating: 5,
      result: "Page-one ranking for 12 local keywords",
      quote: "Four SEO articles a month and suddenly we show up first when anyone searches for a florist in town. The phone rings more, simple as that.",
      platform: "google",
      date: "2026-11-30"
    },
    {
      id: "t6",
      name: "James Whitfield",
      business: "Whitfield Accounting",
      role: "Managing director",
      rating: 4,
      result: "Proposal turnaround cut from 3 days to 1 day",
      quote: "The proposal template is professional and fast to fill in. Clients have commented on it twice now, which never happened before.",
      platform: "website",
      date: "2026-12-01"
    }
  ],

  formats: [
    {
      id: "website",
      label: "Website card",
      description: "A clean testimonial card for a homepage or services page."
    },
    {
      id: "instagram",
      label: "Instagram caption",
      description: "A ready-to-post caption with hashtags, built from the testimonial."
    },
    {
      id: "google",
      label: "Google review",
      description: "The review text as it would appear on a Google Business profile."
    }
  ],

  hashtagSets: {
    website: [],
    instagram: ["#Testimonial", "#ClientLove", "#SmallBusiness", "#HappyCustomers", "#SocialProof"],
    google: []
  },

  sampleNew: {
    name: "Elena Ruiz",
    business: "Ceramics by Elena",
    role: "Founder, online ceramics course",
    rating: 5,
    result: "Course signups up 25% in the first month",
    quote: "The landing page explains the course better than I ever could. Students sign up without emailing me ten questions first.",
    platform: "website",
    date: "2026-12-02"
  }
};
