import React from 'react';
import LandingPage from '@/components/LandingPage';

export default function Home() {
  return <LandingPage />
}

// --- Placeholder Icons (Lucide-React not available, using simple inline SVGs) ---
// const IconShield = (props: React.SVGProps<SVGSVGElement>) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
//   </svg>
// );
// const IconHeartbeat = (props: React.SVGProps<SVGSVGElement>) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M1 12h4l2-8 5 16 3-10 4 6h4"></path>
//   </svg>
// );
// const IconCalendar = (props: React.SVGProps<SVGSVGElement>) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
//     <line x1="16" y1="2" x2="16" y2="6"></line>
//     <line x1="8" y1="2" x2="8" y2="6"></line>
//     <line x1="3" y1="10" x2="21" y2="10"></line>
//   </svg>
// );
// const IconAutomation = (props: React.SVGProps<SVGSVGElement>) => (
//   <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <circle cx="12" cy="12" r="2"></circle>
//     <path d="M16.2 7.8l-1.4 1.4"></path>
//     <path d="M7.8 16.2l1.4-1.4"></path>
//     <path d="M6 12H3"></path>
//     <path d="M18 12h3"></path>
//     <path d="M7.8 7.8L9.2 9.2"></path>
//     <path d="M16.2 16.2l-1.4-1.4"></path>
//     <path d="M12 6V3"></path>
//     <path d="M12 21v-3"></path>
//   </svg>
// );

// // --- Component Data ---

// const featuresData = [
//   {
//     icon: IconShield,
//     title: "Unified Asset Management & Monitoring",
//     items: [
//       "Single-Pane-of-Glass Dashboard: View the status, health, and activity log of every digital asset in one place. No more switching tools.",
//       "Comprehensive Asset Coverage: Seamlessly onboard and monitor domains, subdomains, web applications, REST APIs, webhooks, dedicated servers, and cloud functions.",
//       "Real-Time Health Checks: Configure custom monitoring intervals with instant, multi-channel alerts (Email, SMS, Slack) when an asset fails or degrades in performance.",
//       "Advanced Uptime Analytics: Track historical uptime percentages, latency, and response times with detailed reporting for SLA compliance."
//     ]
//   },
//   {
//     icon: IconCalendar,
//     title: "Proactive Renewal & Lifecycle Management",
//     items: [
//       "Automated Renewal Tracking: Never lose a domain or let an SSL certificate expire again. Track all key expiration dates (Domain, SSL, Certificate Authority) in a centralized calendar.",
//       "Configurable Reminder System: Set up custom, tiered alerts for critical assets, ensuring your team has ample time to act before a renewal deadline."
//     ]
//   },
//   {
//     icon: IconAutomation,
//     title: "Intelligent Automation & Control",
//     items: [
//       "Start/Stop Automation: Implement conditional logic to automatically scale, spin up, or shut down servers and services based on pre-defined criteria (e.g., peak load detection, cost saving schedule).",
//       "Webhooks & API Integration: Trigger custom workflows in third-party services (e.g., deploying backups, escalating tickets) directly from monitoring alerts or status changes."
//     ]
//   }
// ];

// const benefitsData = [
//   {
//     title: "Drastically Reduce Operational Risk",
//     explanation: "Eliminate the human error associated with manual tracking. Proactive renewal alerts and real-time monitoring mean you catch issues before they impact customers or result in costly downtime."
//   },
//   {
//     title: "Reclaim Your Time & Focus",
//     explanation: "Stop spending hours checking disparate systems. Our unified platform consolidates monitoring, reporting, and lifecycle management, freeing up your engineering team to focus on development and innovation, not maintenance."
//   },
//   {
//     title: "Achieve Total Efficiency",
//     explanation: "Leverage intelligent automation to manage costs. Automatically power down non-essential testing or staging environments overnight and spin them back up on demand, saving on cloud computing expenses."
//   },
//   {
//     title: "Gain Comprehensive Visibility",
//     explanation: "Move beyond simple 'is it up?' checks. Access deep, actionable insights into latency, response codes, and regional performance, ensuring consistent global service delivery."
//   },
// ];

// const testimonialsData = [
//   {
//     quote: "Before AssetPro, we used four different tools. Now, our entire digital footprint—over 200 assets—is tracked here. We've cut the time spent on asset maintenance by 60%.",
//     source: "Sarah J., CTO at Mid-size Tech",
//     focus: "Time-Saving & Consolidation"
//   },
//   {
//     quote: "As a small team, domain renewal was always a stressful, manual check. AssetPro is like having a dedicated operations specialist ensuring we never miss a critical deadline. It's truly set-and-forget reliability.",
//     source: "David L., Small Business Owner",
//     focus: "Risk Reduction & Reliability"
//   },
// ];

// // --- Sub-Components ---

// const PrimaryButton: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <button className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-xl hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.02] active:scale-95">
//     {children}
//   </button>
// );

// const SecondaryButton: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <button className="px-8 py-3 border border-indigo-500 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition duration-300">
//     {children}
//   </button>
// );

// const FeatureCard: React.FC<{ icon: React.FC<React.SVGProps<SVGSVGElement>>; title: string; items: string[] }> = ({ icon: Icon, title, items }) => (
//   <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col h-full">
//     <div className="flex items-center mb-4">
//       <Icon className="w-8 h-8 text-indigo-600 mr-3" />
//       <h3 className="text-xl font-bold text-gray-900">{title}</h3>
//     </div>
//     <ul className="space-y-3 text-gray-600 list-none pl-0">
//       {items.map((item, index) => (
//         <li key={index} className="flex items-start">
//           <svg className="w-5 h-5 text-indigo-500 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//           </svg>
//           <span className="leading-relaxed">{item}</span>
//         </li>
//       ))}
//     </ul>
//   </div>
// );

// const BenefitCard: React.FC<{ title: string; explanation: string }> = ({ title, explanation }) => (
//   <div className="p-6 bg-white rounded-xl shadow-md transition duration-300 hover:shadow-xl border border-gray-100">
//     <h3 className="text-xl font-bold text-indigo-700 mb-2">{title}</h3>
//     <p className="text-gray-600">{explanation}</p>
//   </div>
// );

// const TestimonialCard: React.FC<{ quote: string; source: string; focus: string }> = ({ quote, source, focus }) => (
//   <div className="p-6 bg-gray-50 rounded-xl shadow-md border-t-4 border-indigo-500 flex flex-col justify-between h-full">
//     <p className="text-lg italic text-gray-700 mb-4">"{quote.replace(/\[SaaS Name\]/g, 'AssetPro')}"</p>
//     <div className="text-right">
//       <p className="font-semibold text-indigo-600">{source}</p>
//       <p className="text-sm text-gray-500 mt-1">Focus: {focus}</p>
//     </div>
//   </div>
// );


// // --- Main Component ---

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-gray-50 font-['Inter']">
//       {/* Navigation */}
//       <nav className="sticky top-0 z-10 bg-white shadow-md">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
//           <div className="text-2xl font-extrabold text-indigo-600">AssetPro</div>
//           <div className="hidden md:flex space-x-6 text-gray-600 font-medium">
//             <a href="#features" className="hover:text-indigo-600 transition">Features</a>
//             <a href="#benefits" className="hover:text-indigo-600 transition">Benefits</a>
//             <a href="#pricing" className="hover:text-indigo-600 transition">Pricing</a>
//             <a href="#contact" className="hover:text-indigo-600 transition">Contact</a>
//           </div>
//           <PrimaryButton>Get Started</PrimaryButton>
//         </div>
//       </nav>

//       <main>
//         {/* 1. Hero Section (Above the Fold) */}
//         <section className="bg-white pt-16 pb-20 sm:pt-24 sm:pb-32">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//             <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
//               The <span className="text-indigo-600">Unified Control Center</span> for All Your Internet Assets.
//             </h1>
//             <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
//               Stop juggling spreadsheets and siloed tools. Monitor **uptime**, manage **renewals**, and automate web apps, APIs, domains, and servers from one powerful, intelligent platform.
//             </p>
//             <div className="mt-10 flex justify-center space-x-4">
//               <PrimaryButton>Start Your 14-Day Free Trial</PrimaryButton>
//               <SecondaryButton>Request a Live Demo</SecondaryButton>
//             </div>
//             {/* Visual Element Placeholder (Dashboard Mockup) */}
//             <div className="mt-16 rounded-xl shadow-2xl overflow-hidden border-4 border-white transform hover:scale-[1.005] transition duration-500">
//                 <img
//                     src="https://placehold.co/1200x600/4F46E5/ffffff?text=AssetPro+Dashboard+Mockup"
//                     alt="AssetPro Unified Dashboard Screenshot"
//                     className="w-full h-auto object-cover"
//                 />
//             </div>
//           </div>
//         </section>

//         {/* 2. Feature Highlights Section */}
//         <section id="features" className="py-20 sm:py-32 bg-gray-50">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center mb-16">
//               <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Features</h2>
//               <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
//                 Everything You Need to Master Your Digital Footprint
//               </p>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//               {featuresData.map((feature, index) => (
//                 <FeatureCard key={index} {...feature} />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* 4. Benefits Section */}
//         <section id="benefits" className="py-20 sm:py-32 bg-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center mb-16">
//               <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Why AssetPro?</h2>
//               <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
//                 Transform How You Manage Digital Infrastructure
//               </p>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               {benefitsData.map((benefit, index) => (
//                 <BenefitCard key={index} {...benefit} />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* 5. Testimonials and Case Studies */}
//         <section className="py-20 sm:py-32 bg-gray-50">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center mb-16">
//               <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Trust & Results</h2>
//               <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
//                 Trusted by Top Engineering Teams
//               </p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
//               {testimonialsData.map((testimonial, index) => (
//                 <TestimonialCard key={index} {...testimonial} />
//               ))}
//               {/* Mini Case Study Card */}
//               <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col justify-center text-center transition duration-300 hover:shadow-2xl">
//                 <h4 className="text-2xl font-extrabold text-indigo-600 mb-2">TechCorp Success</h4>
//                 <p className="text-lg font-bold text-gray-900">
//                   Increased Uptime by 1.5% and Saved $7,000 in Annual Cloud Costs
//                 </p>
//                 <p className="text-sm text-gray-500 mt-3">
//                   Read how AssetPro's automation features optimized server usage for this high-growth e-commerce brand.
//                 </p>
//                 <button className="mt-4 text-indigo-600 font-semibold hover:text-indigo-800 transition">
//                     View Full Case Study &rarr;
//                 </button>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* 6. Primary CTA Banner */}
//         <section id="pricing" className="bg-indigo-700 py-16">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//             <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
//               Ready to Centralize Your Operations?
//             </h2>
//             <p className="text-xl text-indigo-200 mb-8">
//               Start monitoring, managing, and automating your assets today.
//             </p>
//             <PrimaryButton>
//               Start Your 14-Day Free Trial (No Credit Card Required)
//             </PrimaryButton>
//           </div>
//         </section>
//       </main>

//       {/* 7. Footer */}
//       <footer id="contact" className="bg-gray-900 text-white py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {/* Column 1: Logo & Contact */}
//             <div>
//               <h3 className="text-2xl font-extrabold text-indigo-400 mb-3">AssetPro</h3>
//               <p className="text-sm text-gray-400 mb-4">Unified Asset Management SaaS</p>
//               <p className="text-sm text-gray-400">Email: support@AssetPro.com</p>
//               <p className="text-sm text-gray-400">Operating Globally</p>
//             </div>

//             {/* Column 2: Navigation */}
//             <div>
//               <h4 className="text-lg font-semibold mb-3">Product</h4>
//               <ul className="space-y-2 text-sm text-gray-400">
//                 <li><a href="#features" className="hover:text-indigo-400">Features</a></li>
//                 <li><a href="#benefits" className="hover:text-indigo-400">Benefits</a></li>
//                 <li><a href="#pricing" className="hover:text-indigo-400">Pricing</a></li>
//                 <li><a href="#" className="hover:text-indigo-400">Blog</a></li>
//               </ul>
//             </div>

//             {/* Column 3: Legal & Support */}
//             <div>
//               <h4 className="text-lg font-semibold mb-3">Company</h4>
//               <ul className="space-y-2 text-sm text-gray-400">
//                 <li><a href="#" className="hover:text-indigo-400">About Us</a></li>
//                 <li><a href="#" className="hover:text-indigo-400">Security Statement</a></li>
//                 <li><a href="#" className="hover:text-indigo-400">Terms of Service</a></li>
//                 <li><a href="#" className="hover:text-indigo-400">Privacy Policy</a></li>
//               </ul>
//             </div>

//             {/* Column 4: Social & Secondary CTA */}
//             <div>
//               <h4 className="text-lg font-semibold mb-3">Connect</h4>
//               <div className="flex space-x-3 mb-4">
//                 {/* Placeholder Social Icons */}
//                 <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center cursor-pointer hover:bg-indigo-600 transition">L</span> {/* LinkedIn */}
//                 <span className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center cursor-pointer hover:bg-indigo-600 transition">X</span> {/* X/Twitter */}
//               </div>
//               <a href="#" className="text-sm font-medium text-indigo-400 hover:text-indigo-500 block mt-4">
//                 Dedicated Knowledge Base &rarr;
//               </a>
//               <SecondaryButton>Request a Live Demo</SecondaryButton>
//             </div>

//           </div>
//           <div className="mt-10 pt-8 border-t border-gray-700 text-center text-sm text-gray-500">
//             &copy; {new Date().getFullYear()} AssetPro. All rights reserved.
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// };




