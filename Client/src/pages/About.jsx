// import { BookOpen, Users, Compass, Shield } from "lucide-react";

// export default function About() {
//   const stats = [
//     { label: "Articles Published", value: "1,200+" },
//     { label: "Active Contributors", value: "45+" },
//     { label: "Monthly Readers", value: "250K+" },
//     { label: "Years of Writing", value: "5+" },
//   ];

//   const values = [
//     {
//       icon: <Users className="h-6 w-6 text-primary" />,
//       title: "Community Focused",
//       desc: "We prioritize our community of readers and writers, creating space for constructive feedback and open discussion.",
//     },
//     {
//       icon: <Compass className="h-6 w-6 text-primary" />,
//       title: "Intellectual Curiosity",
//       desc: "We explore complex topics with rigor, diving beneath the headlines to deliver deep contextual insights.",
//     },
//     {
//       icon: <Shield className="h-6 w-6 text-primary" />,
//       title: "Editorial Integrity",
//       desc: "Our writers maintain strict professional standards, verifying sources and presenting facts transparently.",
//     },
//   ];

//   return (
//     <div className="animate-fadeIn max-w-4xl mx-auto py-4">
//       {/* Hero Section */}
//       <div className="text-center mb-16">
//         <div className="flex justify-center mb-4">
//           <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-100">
//             <BookOpen className="h-8 w-8 text-primary" />
//           </div>
//         </div>
//         <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">Our Mission</h1>
//         <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
//           At InsightInk, we believe in the power of words to inspire, inform, and connect. We compile stories, experiences, and analysis from expert voices across technology, business, design, and health.
//         </p>
//       </div>

//       {/* Stats Counter grid */}
//       <section className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-border mb-16">
//         {stats.map((stat, i) => (
//           <div key={i} className="text-center">
//             <p className="text-2xl sm:text-3xl font-extrabold text-primary">{stat.value}</p>
//             <p className="text-xs text-muted-foreground mt-1 font-semibold">{stat.label}</p>
//           </div>
//         ))}
//       </section>

//       {/* Core Values Section */}
//       <section className="mb-16">
//         <h2 className="text-2xl font-bold mb-8 text-center tracking-tight">Our Core Values</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {values.map((v, i) => (
//             <div key={i} className="bg-white dark:bg-slate-900 border border-border p-6 rounded-2xl flex flex-col gap-4">
//               <div className="p-2.5 bg-blue-50 dark:bg-blue-950/20 rounded-xl w-fit">
//                 {v.icon}
//               </div>
//               <h3 className="font-bold text-base">{v.title}</h3>
//               <p className="text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Team Description */}
//       <section className="bg-slate-50 dark:bg-slate-900/50 p-8 sm:p-10 rounded-3xl border border-border text-center">
//         <h2 className="text-xl font-bold mb-3 tracking-tight">Want to contribute?</h2>
//         <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-lg mx-auto">
//           We are always looking for passionate writers, industry experts, and developers to share their stories with our global community.
//         </p>
//         <button className="bg-primary hover:bg-blue-700 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-colors">
//           Join as a Writer
//         </button>
//       </section>
//     </div>
//   );
// }
