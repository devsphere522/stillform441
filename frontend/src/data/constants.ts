/* ===================================================
 * CONSTANTS — All site data in one place
 * ===================================================
 * Update text, links, testimonials, etc. here.
 * =================================================== */

/* ===== PERSONAL INFO ===== */
/* Change your name, email, phone, socials here */
export const PERSONAL = {
  name: "Tanjim Hasan",
  title: "Creative Designer & Photo Editor",
  tagline: "Transforming Ordinary Photos Into Extraordinary Visual Experiences.",
  email: "tanjimhasan389@gmail.com",       // <-- UPDATE YOUR EMAIL
  // phone: "+880 1401899976",            // <-- UPDATE YOUR PHONE
  whatsapp: "https://wa.me/8801401899976",         // <-- UPDATE YOUR WHATSAPP LINK
  location: "Bangladesh",
  // website: "https://tanjimhasan.com",
};

/* ===== HANDWRITING EFFECT ===== */
export const INK = {
  speed: 1,          // 1 = the full 2.5s intro, 0.5 = half as fast
  color: "#1F2270",  // royal blue ink
  penSize: 1,        // 1 = normal, 0.8 = smaller
};

/* ===== SOCIAL LINKS ===== */
/* Update your social media URLs here */
export const SOCIALS = {
  instagram: "https://www.instagram.com/heyits.tanjim/",     // <-- UPDATE
  // behance: "https://behance.net/tanjimhasan",          // <-- UPDATE
  // linkedin: "https://linkedin.com/in/tanjimhasan",     // <-- UPDATE
  // dribbble: "https://dribbble.com/tanjimhasan",        // <-- UPDATE
  facebook: "https://www.facebook.com/tanjim.hasan.108811",        // <-- UPDATE
  // twitter: "https://twitter.com/tanjimhasan",          // <-- UPDATE
  // youtube: "https://youtube.com/@tanjimhasan",         // <-- UPDATE
};

/* ===== STATS ===== */
/* Update your numbers here */
export const STATS = [
  { number: 500, suffix: "+", label: "Projects Completed" },
  { number: 120, suffix: "+", label: "Happy Clients" },
  { number: 3, suffix: "+", label: "Years Experience" },
  { number: 15, suffix: "+", label: "Countries Served" },
];

/* ===== SERVICES ===== */
/* heroImage: the service's cover photo, taken from the portfolio work */
export const SERVICES = [
  {
    id: "real-estate",
    title: "Real Estate Photo Editing",
    shortDesc: "Transform property photos into stunning visual showcases that sell faster and at higher prices.",
    description: "I specialize in transforming ordinary real estate photographs into breathtaking visual masterpieces. From HDR blending and sky replacement to virtual staging and twilight conversions, every image is meticulously crafted to showcase properties at their absolute best.",
    heroImage: "/images/real-estate/Pilar Shoots - ImmoBlauw HR-17-Edit.jpg",
    benefits: [
      { icon: "✦", title: "HDR Blending", desc: "Perfect exposure balancing for every room and exterior shot." },
      { icon: "🌅", title: "Sky Replacement", desc: "Transform overcast skies into stunning blue or twilight scenes." },
      { icon: "🏠", title: "Virtual Staging", desc: "Add beautiful furniture and décor to empty rooms digitally." },
      { icon: "🎨", title: "Color Enhancement", desc: "Rich, true-to-life colors that make spaces feel inviting." },
      { icon: "✨", title: "Object Removal", desc: "Clean up clutter and distractions for pristine presentations." },
      { icon: "🌙", title: "Twilight Conversion", desc: "Transform daytime shots into magical twilight scenes." },
    ],
    workflow: [
      "Upload your property photos via our secure portal",
      "Professional RAW processing and exposure correction",
      "Advanced color grading and white balance adjustment",
      "Sky replacement and environmental enhancement",
      "Detail retouching and perspective correction",
      "Final quality review and delivery within 24 hours",
    ],
  },
  {
    id: "airbnb",
    title: "Airbnb Photo Editing",
    shortDesc: "Make your rental property irresistible with warm, inviting photos that boost bookings.",
    description: "First impressions matter on Airbnb. My specialized editing process transforms your rental photos into warm, inviting visual stories that make guests instantly want to book. From cozy bedrooms to stunning outdoor spaces, every image is edited to maximize your booking potential.",
    heroImage: "/images/real-estate/Media room_A.jpg",
    benefits: [
      { icon: "🏡", title: "Warm Toning", desc: "Create cozy, inviting atmospheres that guests love." },
      { icon: "💡", title: "Light Enhancement", desc: "Brighten dark corners and create perfect ambient lighting." },
      { icon: "🛋️", title: "Space Enhancement", desc: "Make rooms appear spacious and welcoming." },
      { icon: "📱", title: "Mobile Optimized", desc: "Images optimized for Airbnb's mobile-first platform." },
      { icon: "🎯", title: "Listing Strategy", desc: "Photo order recommendations to maximize conversions." },
      { icon: "⚡", title: "Quick Turnaround", desc: "Fast 12-24 hour delivery for time-sensitive listings." },
    ],
    workflow: [
      "Send your Airbnb property photos",
      "Brightness and white balance optimization",
      "Warm, inviting color grading",
      "Clutter removal and space enhancement",
      "Detail polishing and consistency check",
      "Optimized delivery for all Airbnb image requirements",
    ],
  },
  {
    id: "wildlife",
    title: "Wildlife Photo Editing",
    shortDesc: "Bring the raw beauty of nature to life with expert color grading and detail enhancement.",
    description: "Wildlife photography captures fleeting moments of raw beauty. My editing process enhances these precious captures while preserving the authenticity of each scene. From dramatic African safaris to intimate forest encounters, I bring out the very best in nature photography.",
    heroImage: "/images/wildlife/IMG_0538.jpg",
    benefits: [
      { icon: "🎨", title: "Color Grading", desc: "Cinematic color grading that brings nature to life." },
      { icon: "🔍", title: "Detail Sharpening", desc: "Bring out every feather, fur, and scale in stunning detail." },
      { icon: "🌿", title: "Background Enhancement", desc: "Clean and enhance backgrounds for professional presentations." },
      { icon: "🌄", title: "Light Enhancement", desc: "Perfect golden hour and natural lighting effects." },
      { icon: "📸", title: "RAW Processing", desc: "Expert RAW file processing for maximum quality." },
      { icon: "🖼️", title: "Print Ready", desc: "High-resolution editing suitable for large prints and exhibitions." },
    ],
    workflow: [
      "Upload your wildlife RAW files",
      "Careful exposure and highlight recovery",
      "Precise color grading for natural tones",
      "Detail sharpening and noise reduction",
      "Background cleanup and composition refinement",
      "Export in multiple formats for web and print",
    ],
  },
];

/* ===== PROCESS STEPS ===== */
export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Receive Photos",
    desc: "You share your raw photographs through our secure upload portal or preferred method. We accept all major file formats including RAW, JPEG, and TIFF.",
  },
  {
    number: "02",
    title: "Professional Editing",
    desc: "Each image receives meticulous attention through exposure correction, composition refinement, and initial color adjustments to establish the perfect foundation.",
  },
  {
    number: "03",
    title: "Color Correction",
    desc: "Advanced color grading brings your images to life with cinematic tones, perfect white balance, and rich color depth that sets your photos apart.",
  },
  {
    number: "04",
    title: "Fine Details",
    desc: "Every detail matters. From removing unwanted objects to enhancing textures and ensuring pixel-perfect sharpness — nothing is overlooked.",
  },
  {
    number: "05",
    title: "Delivery",
    desc: "Final images are delivered in your preferred format within the agreed timeframe. Unlimited revisions ensure your complete satisfaction.",
  },
];

/* ===== SOFTWARE SKILLS ===== */
export const SOFTWARE = [
  { name: "Adobe Photoshop", icon: "Ps" },
  { name: "Lightroom Classic", icon: "Lr" },
  { name: "After Effects", icon: "Ae" },
  { name: "Premiere Pro", icon: "Pr" },
  { name: "Canva", icon: "Cv" },
  { name: "CapCut", icon: "Cc" },
  { name: "Figma", icon: "Fi" },
];

/* ===== WHY CHOOSE ME ===== */
export const WHY_CHOOSE = [
  {
    icon: "⚡",
    title: "Fast Delivery",
    desc: "24-48 hour turnaround for most projects. Rush delivery available for urgent needs.",
  },
  {
    icon: "🔍",
    title: "Attention to Detail",
    desc: "Every pixel is examined. Every adjustment is intentional. Your images receive the care they deserve.",
  },
  {
    icon: "💬",
    title: "Professional Communication",
    desc: "Clear, responsive communication throughout the entire process. You're never left guessing.",
  },
  {
    icon: "♾️",
    title: "Unlimited Revisions",
    desc: "Your satisfaction is guaranteed. I refine every edit until it exceeds your expectations.",
  },
  {
    icon: "🏠",
    title: "Real Estate Expertise",
    desc: "Specialized knowledge of real estate photography standards and MLS requirements.",
  },
  {
    icon: "🎬",
    title: "Creative Storytelling",
    desc: "Every image tells a story. I craft visual narratives that captivate and convert.",
  },
];

/* ===== TESTIMONIALS ===== */
/* Update or add more testimonials here */
export const TESTIMONIALS = [
  {
    id: 1,
    name: "bestretouching",
    // role: "Real Estate Agent, RE/MAX",
    quote: "Great quality editing",
    rating: 5,
    // initials: "SM",
  },
  {
    id: 2,
    name: "daan_orz",
    // role: "Airbnb Superhost",
    quote: "I'm extremely pleased with Tanjim's color grading work on my images. He expertly adjusted the colors to match my vision, creating a cohesive look across all photos. His communication was clear and efficient, making the process smooth and enjoyable. Highly recommend Tanjim for professional and impressive color work!",
    rating: 5,
    // initials: "JR",
  },
  {
    id: 3,
    name: "daan_orz",
    // role: "Wildlife Photographer",
    quote: "This was my second time working with Tanjim, and once again, he exceeded my expectations. He skillfully edited and color-graded my images, perfectly matching the aesthetic I was aiming for with my references. The delivery was impressively quick, and the quality of work was outstanding. I highly recommend his services and will definitely be returning for more.",
    rating: 5,
    // initials: "EC",
  },
  {
    id: 4,
    name: "tonnyverweijjj",
    // role: "Property Photographer",
    quote: "Delivery really fast.",
    rating: 5,
    // initials: "MT",
  },
  {
    id: 5,
    name: "jacobgoet1",
    // role: "Interior Designer",
    quote: "nice work and good understanding on the job. thanks!",
    rating: 5,
    // initials: "LA",
  },
  // ===================================================
  // ADD MORE TESTIMONIALS BELOW
  // Just copy the object structure above
  // ===================================================
];

/* ===== FAQ ===== */
export const FAQ_DATA = [
  {
    question: "What is your typical turnaround time?",
    answer: "Standard turnaround is 24-48 hours for most projects. For real estate, I offer same-day rush delivery. Bulk orders may take 2-3 business days depending on volume.",
  },
  {
    question: "What file formats do you accept and deliver?",
    answer: "I accept RAW, JPEG, TIFF, PNG, and PSD files. Delivery formats include high-resolution JPEG, PNG, TIFF, and PSD. I can customize output to match your specific requirements.",
  },
  {
    question: "How does the revision process work?",
    answer: "I offer unlimited revisions until you're completely satisfied. Simply share your feedback and I'll make adjustments promptly. Most clients are thrilled with the first delivery.",
  },
  {
    question: "What are your pricing packages?",
    answer: "Pricing varies based on the type of editing, complexity, and volume. I offer per-image pricing, bulk packages, and monthly retainer plans. Contact me for a custom quote tailored to your needs.",
  },
  {
    question: "Do you offer bulk discounts for large projects?",
    answer: "Absolutely! I offer competitive volume discounts for orders of 50+ images. Regular clients also benefit from loyalty pricing. Let's discuss your project size for the best rate.",
  },
  {
    question: "Can you match a specific editing style?",
    answer: "Yes! I can match any editing style you prefer. Simply share reference images or mood boards and I'll replicate the look perfectly while maintaining the highest quality standards.",
  },
  {
    question: "How do you ensure the security of my photos?",
    answer: "All files are transferred through encrypted channels and stored on secure servers. Your images are never shared or used without explicit permission. Privacy and confidentiality are guaranteed.",
  },
];

/* ===== NAVIGATION LINKS ===== */
export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/#services" },
  { label: "Contact", path: "/contact" },
];

/* ===== FEATURED PROJECTS ===== */
/* These are displayed on the homepage */
export const FEATURED_PROJECTS = [
  {
    id: 1,
    title: "Luxury Villa Showcase",
    category: "Real Estate",
    image: "https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    link: "/services/real-estate",
  },
  {
    id: 2,
    title: "Mountain Retreat Listing",
    category: "Airbnb",
    image: "https://images.pexels.com/photos/30767896/pexels-photo-30767896.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    link: "/services/airbnb",
  },
  {
    id: 3,
    title: "African Safari Collection",
    category: "Wildlife",
    image: "https://images.pexels.com/photos/19281386/pexels-photo-19281386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    link: "/services/wildlife",
  },
  {
    id: 4,
    title: "Urban Apartment Series",
    category: "Real Estate",
    image: "https://images.pexels.com/photos/11208982/pexels-photo-11208982.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    link: "/services/real-estate",
  },
];

/* ===== CLIENT MARQUEE NAMES ===== */
export const CLIENT_NAMES = [
  "RE/MAX", "Keller Williams", "Century 21", "Airbnb", "VRBO",
  "Zillow", "Realtor.com", "National Geographic", "Booking.com",
  "Sotheby's", "Christie's", "Compass", "eXp Realty",
];
