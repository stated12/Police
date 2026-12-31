// Edit names, contacts and prices here.
export const site = {
  name: "Private Police Learning Academy",
  tagline: "Learn • Train • Lead",
  leadMentor: "Bhavabhai Patel",
  motto: "Together for a Safer, Stronger and More Secure India",
  email: "REPLACE-with-your-email@example.com",
  phone: "REPLACE with your phone number",
  address: "REPLACE with your registered business address",
  legalName: "REPLACE with your registered business name",
  disclaimer:
    "A private educational institution. Not affiliated with, endorsed by or part of any police force or government body. Courses and certificates do not confer police powers, rank, recruitment or any government-recognised qualification.",
};

export const PASS = { key: "annual", label: "All-Access Annual Pass", inr: 4999, days: 365 };
export const BUNDLE_INR = 2999; // all 10 courses of one category
export const PASS_MARK = 70;    // assessment pass percentage
export const rupees = (n) => (n === 0 ? "Free" : "₹" + n.toLocaleString("en-IN"));
