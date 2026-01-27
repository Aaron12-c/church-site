// churchStyles.js
// Tailored styles for a Church Website

// ⛪ Navbar
export const navbarStyles = {
  container: "fixed top-0 w-full bg-green-900 text-white shadow-lg z-50",
  inner: "max-w-7xl mx-auto flex justify-between items-center p-4",
  logo: "text-2xl font-bold tracking-wide text-yellow-400",
  links: "hidden md:flex space-x-8 text-gray-200 font-medium",
  linkItem: "hover:text-yellow-400 transition duration-200",
  button: "bg-yellow-400 hover:bg-yellow-500 px-5 py-2 rounded-lg text-green-900 font-semibold transition duration-200",
};

// 🌤 Hero Section
export const heroSectionStyles = {
  container: "bg-gradient-to-r from-green-900 to-green-700 text-white py-32 px-6 flex flex-col items-center text-center",
  heading: "text-4xl md:text-6xl font-extrabold leading-tight mb-6",
  subtext: "text-gray-200 max-w-2xl mb-8",
  button: "bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded-xl text-green-900 font-semibold transition",
  image: "w-full max-w-3xl rounded-xl shadow-2xl border border-green-800",
};

// 🙏 Login / Member Area
export const loginSignupStyles = {
  container: "flex flex-col justify-center items-center min-h-screen bg-gray-100",
  card: "bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-200",
  title: "text-3xl font-bold text-center text-green-900 mb-6",
  input: "w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-600",
  button: "w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg font-semibold transition",
  link: "text-green-700 hover:underline mt-4 text-center block",
};

// 📖 Ministries / Programs
export const homeProgramsStyles = {
  container: "py-20 bg-gray-50",
  title: "text-4xl font-bold text-center mb-10 text-green-900",
  grid: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4",
  card: "bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition transform duration-300 border border-gray-200",
  image: "w-full h-52 object-cover",
  info: "p-5",
  name: "text-lg font-semibold text-gray-800",
  schedule: "text-green-700 font-medium mt-2",
  button: "mt-4 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg font-semibold transition",
};

// 📜 Sermon Details
export const sermonDetailsStyles = {
  container: "max-w-6xl mx-auto py-20 px-4 grid md:grid-cols-2 gap-12",
  image: "w-full rounded-xl shadow-xl border border-gray-300 object-cover",
  info: "flex flex-col justify-center",
  title: "text-4xl font-bold text-green-900 mb-3",
  preacher: "text-xl text-yellow-500 font-semibold mb-4",
  description: "text-gray-700 leading-relaxed mb-6",
  button: "bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold w-fit",
};

// 💬 Testimonies
export const testimoniesStyles = {
  container: "bg-gray-100 py-20",
  title: "text-4xl font-bold text-center text-green-900 mb-12",
  grid: "grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4",
  card: "bg-white p-6 rounded-xl shadow-md border border-gray-200",
  quote: "text-gray-700 italic mb-4",
  author: "text-green-700 font-semibold",
};

// 🏛 About Church
export const aboutStyles = {
  container: "bg-white py-20 px-6 text-gray-800",
  wrapper: "max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center",
  image: "rounded-xl shadow-lg border border-gray-300",
  content: "space-y-6",
  title: "text-4xl font-bold text-green-900",
  subtitle: "text-lg text-gray-600 leading-relaxed",
  highlight: "text-yellow-500 font-semibold",
  button: "inline-block bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold transition",
};

// ⚙️ Admin Panel
export const adminDashboardStyles = {
  container: "min-h-screen bg-gray-100 flex",
  sidebar: "w-64 bg-green-900 text-white flex flex-col p-6 space-y-4",
  sidebarItem: "py-2 px-3 rounded-lg hover:bg-green-700 transition cursor-pointer",
  main: "flex-1 p-8",
  header: "text-3xl font-bold text-green-900 mb-6",
  statsGrid: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-10",
  statCard: "bg-white p-6 rounded-lg shadow-md border border-gray-200",
  statTitle: "text-gray-500 font-medium",
  statValue: "text-2xl font-bold text-green-900",
};

// 📞 Contact Page
export const contactStyles = {
  container: "bg-gray-50 py-20 px-6",
  wrapper: "max-w-5xl mx-auto grid md:grid-cols-2 gap-10",
  info: "space-y-6 text-gray-700",
  title: "text-4xl font-bold text-green-900 mb-4",
  subtitle: "text-gray-600",
  contactItem: "flex items-center gap-3 text-gray-800",
  icon: "text-green-700 text-xl",
  form: "bg-white shadow-lg rounded-xl p-8 border border-gray-200",
  input: "w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-600",
  textarea: "w-full border border-gray-300 rounded-lg p-3 mb-4 h-32 focus:outline-none focus:ring-2 focus:ring-green-600",
  button: "w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg font-semibold transition",
};

// 🤝 Partnership / Give
export const partnershipStyles = {
  container: "bg-white py-20 px-6",
  title: "text-4xl font-bold text-center text-green-900 mb-10",
  card: "max-w-4xl mx-auto bg-gray-50 p-10 rounded-xl shadow-lg border border-gray-200",
  text: "text-gray-700 leading-relaxed mb-6",
  button: "bg-yellow-400 hover:bg-yellow-500 text-green-900 px-6 py-3 rounded-lg font-semibold",
};

// 🧾 Footer
export const footerStyles = {
  container: "bg-green-900 text-gray-300 py-10",
  grid: "max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6",
  title: "text-white font-bold text-lg mb-4",
  link: "block mb-2 hover:text-yellow-400 transition",
  copyright: "text-center text-gray-400 mt-10 text-sm",
};
