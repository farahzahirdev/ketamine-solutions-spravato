export const site = {
  logo: "/images/logo.jpg",
  phone: "(864) 528-1634",
  phoneHref: "tel:+18645281634",
  website: "https://ketaminesolutions.net/",
  privacyUrl: "https://ketaminesolutions.net/",
  addressLines: ["138 Milestone Way, Suite A", "Greenville, SC 29615"],
  hours: "Mon, Wed-Fri 10am-7pm · Sat 10am-2pm",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=138+Milestone+Way+Suite+A,+Greenville,+SC+29615",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ketamine+Solutions+138+Milestone+Way+Suite+A+Greenville+SC",
  labelUrl:
    "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d81a6a79-a74a-44b7-822c-0dfa3036eaed",
  images: {
    hero: "/images/hero-mist-hq.jpg",
    treatmentRoom: "/images/treatment-room.jpg",
    exterior: "/images/clinic-exterior.png",
  },
  ghl: {
    origin: "https://go.4tms.com",
    embedScriptSrc: "https://go.4tms.com/js/form_embed.js",
    qualifyForm: {
      id: "jGT5xShAXPHy1YQKw0Fv",
      iframeId: "inline-jGT5xShAXPHy1YQKw0Fv",
      title: "Spravato inquiry",
      height: "2115",
      minHeight: "720px",
      /** Form is shared with the IV page; this preselects the service. */
      src: "https://go.4tms.com/widget/form/jGT5xShAXPHy1YQKw0Fv?interested_in=Spravato",
    },
  },
} as const;
