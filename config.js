/* =====================================================================
   config.js — এই একটি ফাইল থেকেই পুরো ওয়েবসাইটের লেখা, ছবি ও লিংক বদলানো যায়।
   HOW TO EDIT: Change only the text between the quotation marks " ".
   Do NOT delete quotation marks, commas (,) or brackets { } [ ].
   ===================================================================== */
window.SITE_CONFIG = {

  brandName: "RoadMap – BUP & JU Admission Care",
  logo: "assets/logo.png",   // logo is PNG, so the path ends with .png

  // Small line shown just under the header logo (always visible)
  tagline: "The Best BUP Admission Platform ",

  hero: {
    headline: "Every Dream Needs a Roadmap",
    description: "We help you navigate your admission journey with the right preparation, resources, and guidance.",
    coursesButton: "Explore Courses",
    publicationsButton: "Explore Publications"
  },

  /* ---------------- COURSES (exactly 4) ----------------
     image: course thumbnail path (SQUARE 1:1 images, e.g. 1080x1080)
     link : WhatsApp link — format https://wa.me/8801XXXXXXXXX                */
  coursesSection: {
    title: "Running Courses",
    subtitle: "Explore our specially designed admission preparation programs.",
    buttonText: "Enroll Now"
  },
  courses: [
    { name: "ROADMAP EXCLUSIVE INTENSIVE CARE", description: "Specialized for BBA-General, FBS, FASS & FSSS", image: "assets/courses/course-01.jpg", link: "https://wa.me/8801810084542" },
    { name: "ROADMAP SPECIAL EXAM BATCH", description: "Specialized for BUP, JU & RU", image: "assets/courses/course-02.jpg", link: "https://wa.me/8801810084542" },
    { name: "ROADMAP SPECIAL EXAM BATCH", description: "Specialized for BUP- FST, FMS & FET", image: "assets/courses/course-03.jpg", link: "https://wa.me/8801810084542" },
    { name: "SPECIAL GK COURSE", description: "Specialized for JU- B, C, E & IBA Unit", image: "assets/courses/course-04.jpg", link: "https://wa.me/8801810084542" }
  ],

  /* ---------------- PUBLICATIONS (exactly 7) ----------------
     image: book cover path (any size works; it fits the frame automatically)
     link : the page/chat where students can order                          */
  publicationsSection: {
    title: "All Publications",
    subtitle: "The right resources for your next big step.",
    buttonText: "Order Now"
  },
  books: [
    { name: "RoadMap 1 - Bangla", description: "A Complete Suggestion for Bangla", image: "assets/books/book-01.jpg", link: "https://wa.me/8801810084542" },
    { name: "RoadMap 2 - English", description: "A Complete Suggestion for English", image: "assets/books/book-02.jpg", link: "https://wa.me/8801810084542" },
    { name: "RoadMap 3 - General Knowledge", description: "A Complete Suggestion for GK", image: "assets/books/book-03.jpg", link: "https://wa.me/8801810084542" },
    { name: "RoadMap - Question Bank", description: "BUP Question Bank & Model Test Exercise", image: "assets/books/book-04.jpg", link: "https://wa.me/8801810084542" },
    { name: "Special Overview For BUP FST-FMS-FET", description: "Physics-Chemistry-Mathematics-Biology", image: "assets/books/book-05.jpg", link: "https://wa.me/8801810084542" },
    { name: "RoadMap - Math Special", description: "Special Math Suggestions & Exercises for BUP", image: "assets/books/book-06.jpg", link: "https://wa.me/8801810084542" },
    { name: "Jahangirnagar Special", description: "A Special Combined Suggestion for JU", image: "assets/books/book-07.jpg", link: "https://wa.me/8801810084542" }
  ],

  /* ---------------- COMMUNITY ---------------- */
  community: {
    title: "Grow Together. Achieve Together.",
    text: "Your admission journey becomes better when you grow with the right community. Connect with fellow aspirants, stay updated and move forward together.",
    buttonText: "Visit Our Facebook Page"
  },

  /* ---------------- CONTACT & FOOTER ---------------- */
  facebook: "https://www.facebook.com/roadmap.admissioncare",     // put your page link here
  email: "roadmap.admissioncare@gmail.com",
  phone: "01810084542",
  aboutUs: "Roadmap is an admission preparation online platform dedicated to helping students achieve their admission goals through quality resources and guidance.",
  footerLinks: [
    { text: "Courses", url: "#courses" },
    { text: "Publications", url: "#publications" },
    { text: "WhatsApp", url: "https://wa.me/8801810084542" }
  ],
  copyright: "© 2026 RoadMap – BUP & JU Admission Care. All rights reserved."
};
