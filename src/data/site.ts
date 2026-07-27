export const site = {
  name: "Jägare Ridge Golf Club",
  shortName: "Jagare Ridge",
  url: "https://www.jagaregolf.com",
  bookingUrl:
    import.meta.env.PUBLIC_BOOKING_URL ??
    "https://www.tee-on.com/PubGolf/servlet/com.teeon.teesheet.servlets.golfersection.ComboLanding?RestrictToType=false&CourseCode=JAGA&LoginType=1&&CourseCode=JAGA&CourseGroupID=10137",
  phone: "780-432-4030",
  phoneBooking: "780-432-4030 (Ext. 1)",
  email: {
    proshop: "proshop@jagaregolf.com",
    tournaments: "tyler@jagaregolf.com",
    functions: "functions@jagaregolf.com"
  },
  address: {
    street: "14931 Ellerslie Road SW",
    city: "Edmonton",
    province: "AB",
    postal: "T6W 1A4"
  },
  directions:
    "Take Anthony Henday to the south portion of Edmonton. Exit at Rabbit Hill Road and proceed south to Ellerslie Road (9th Ave SW). Turn left on Ellerslie Road heading east, drive approximately 500 yards, then turn right into Jagare Ridge Golf Club.",
  social: {
    facebook: "https://facebook.com/jagaregolf",
    instagram: "https://instagram.com/jagaregolf",
    twitter: "https://twitter.com/jagaregolf"
  },
  clubhouseHours: {
    weekday: "Monday – Friday: 8 am – 10 pm",
    weekend: "Saturday, Sunday and Holidays: 7 am – 10 pm",
    season: "Mid April – Mid October, 7 days a week 9 am – dark (golf season)"
  },
  bookingNote:
    "Book online up to 7 days in advance. A valid credit card is required to hold your tee time.",
  staff: [
    {
      name: "Tyler Rumpel",
      title: "PGA of Canada Head Professional / Director of Golf Operations",
      phone: "780-432-4030 (Ext. 2)",
      email: "tyler@jagaregolf.com",
      areas: ["Tournaments", "Group bookings", "Multi-play packages", "Lessons"]
    },
    {
      name: "Tara and Sijo Sauru",
      title: "Food and Beverage Managers / Functions",
      phone: "780-994-3234",
      email: "functions@jagaregolf.com",
      areas: ["Clubhouse dining", "Private functions"]
    },
    {
      name: "Jim Shannon",
      title: "CGSA Superintendent",
      phone: "780-430-1787",
      email: "superintendent@jagaregolf.com",
      areas: ["Course conditions"]
    }
  ],
  proshopStaff: [
    "Tyler Rumpel – PGA of Canada Head Professional",
    "Wayne Hall – PGA of Canada Lifetime Member",
    "Katie Cameron – Shop Assistant",
    "Evan Winch – Shop Assistant",
    "Donovan Caldwell – Shop Assistant",
    "Emmy Rumpel – Shop Assistant",
    "Sadie Low – Shop Assistant"
  ],
  maintenanceDays: [
    "April 27",
    "May 11",
    "May 25",
    "June 8",
    "June 22",
    "July 6",
    "July 20",
    "August 4 (Tuesday)",
    "August 17",
    "August 31",
    "September 14",
    "September 28"
  ]
} as const;

export const formatAddress = () => {
  const { street, city, province, postal } = site.address;
  return `${street}, ${city}, ${province} ${postal}`;
};

export const formatPhoneLink = (phone: string) => phone.replace(/[^\d+]/g, "");
