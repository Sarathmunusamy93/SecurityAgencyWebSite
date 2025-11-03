import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import securityImage from './assets/securityImage.png'



// Security Agency Single-File React Component (Tailwind CSS)
// Usage:
// 1) This component is a ready-to-use page. Add to a Vite/CRA project with Tailwind configured.
// 2) Replace placeholder text, logo, and contact endpoint as needed.
// 3) SEO: add react-helmet or update <head> in your app's index.html for meta tags.

export default function SecurityAgencyWebsite() {
  const company = {
    name: "Sarath Security Services",
    tagline: "Reliable. Discreet. Professional.",
    phone: "+91 XXXX XXXXXX",
    email: "sarath.munusamy93@gmail.com",
    address: "Chennai, Tamil Nadu, India",
  };

  const services = [
    {
      id: 1,
      title: "Personal Security / Executive Protection",
      desc:
        "Close protection for executives, VIPs and families — trained officers, advance planning and secure transport coordination.",
      bullets: [
        "Executive protection details",
        "Threat assessments & travel security",
        "Discreet, unarmed & armed teams (as per local laws)",
      ],
    },
    {
      id: 2,
      title: "Manpower & Housekeeping Facility Management",
      desc:
        "Reliable housekeeping, facility staff and operational supervisors for residential and commercial properties.",
      bullets: ["Trained housekeeping staff", "Shift rostering & supervision", "Inventory & supplies management"],
    },
    {
      id: 3,
      title: "Event & Site Security",
      desc:
        "Crowd control, access management and on-site response for concerts, conferences and corporate events.",
      bullets: ["Entry screening", "Patrol teams", "Rapid incident response"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" >
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-800 rounded-md flex items-center justify-center text-white font-bold">LOGO</div>
            <div>
              <h1 className="font-semibold text-lg">{company.name}</h1>
              <p className="text-xs text-slate-500">{company.tagline}</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#services" className="hover:text-slate-700">Services</a>
            <a href="#about" className="hover:text-slate-700">About</a>
            <a href="#contact" className="hover:text-slate-700">Contact</a>
            <a href="#quote" className="bg-slate-900 text-white px-4 py-2 rounded-md text-sm">Get a Quote</a>
          </nav>

          <div className="md:hidden">
            {/* Mobile: simple anchor list could be extended to a drawer */}
            <a href="#contact" className="text-sm underline">Contact</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="heading max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-8 items-center">
          <div className='details'>
            <h2 className="text-4xl font-bold leading-tight">Professional Security & Facility Management</h2>
            <p className="mt-4 text-slate-200 max-w-xl">We provide trained personnel and tailored security solutions — from personal protection to comprehensive housekeeping and facility services for businesses and residences.</p>

            <div className="mt-6 flex gap-3 contact">
              <a href="#contact" className="bg-amber-400 text-slate-900 px-4 py-2 rounded-md font-medium">Request a Quote</a>
              <a href="#services" className="border border-amber-300 px-4 py-2 rounded-md">Our Services</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-5 p-4 rounded">
                <div className="text-xs text-slate-300">Operations</div>
                <div className="text-xl font-semibold">24/7</div>
              </div>
              <div className="bg-white bg-opacity-5 p-4 rounded">
                <div className="text-xs text-slate-300">Years Experience</div>
                <div className="text-xl font-semibold">12+</div>
              </div>
            </div>
          </div>

   
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold">Our Services</h3>
        <p className="mt-2 text-slate-600 max-w-2xl">Comprehensive security and facility offerings. We assess your needs and create a customised plan with trained staff and supervisory support.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <article key={s.id} className="bg-white rounded-lg shadow-sm p-6 border">
              <h4 className="font-semibold text-lg">{s.title}</h4>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              <ul className="mt-3 text-sm text-slate-700 list-disc list-inside">
                {s.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <a href="#contact" className="mt-4 inline-block text-sm underline">Get this service</a>
            </article>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold">Why clients choose {company.name}</h3>
            <p className="mt-3 text-slate-600">We combine industry-standard training, strict hiring practices and continuous supervision to ensure safety, professionalism and reliability.</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border rounded">
                <div className="font-semibold">Rigorous vetting</div>
                <div className="text-sm text-slate-600">Background checks and structured training for all staff.</div>
              </div>
              <div className="p-4 border rounded">
                <div className="font-semibold">Flexible staffing</div>
                <div className="text-sm text-slate-600">Short-term, long-term and shift-based solutions.</div>
              </div>
              <div className="p-4 border rounded">
                <div className="font-semibold">Compliance</div>
                <div className="text-sm text-slate-600">Local law and labour-compliant contracts.</div>
              </div>
              <div className="p-4 border rounded">
                <div className="font-semibold">Confidentiality</div>
                <div className="text-sm text-slate-600">Discreet services and secure handling of client information.</div>
              </div>
            </div>
          </div>

          <aside className="p-6 border rounded">
            <div className="text-sm text-slate-500">Contact</div>
            <div className="font-semibold mt-1">{company.phone}</div>
            <div className="text-sm text-slate-500 mt-2">{company.email}</div>
            <div className="mt-4">
              <a href="#quote" className="inline-block bg-slate-900 text-white px-4 py-2 rounded">Request a Quote</a>
            </div>
          </aside>
        </div>
      </section>

      {/* About / Content area where you can add case studies or team */}
   

      {/* Contact / Quote form */}
      <section id="contact" className="bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-2xl font-bold">Get in touch</h3>
          <p className="mt-2 text-slate-600">Tell us about your requirement and we will send a tailored proposal.</p>

          <form
            id="quote"
            className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              // Placeholder: integrate with your backend / Email service here.
              alert('Thanks — your enquiry was captured. Integrate this form with your backend to receive leads.');
            }}
          >
            <input name="name" placeholder="Full name" className="p-3 border rounded" required />
            <input name="company" placeholder="Company (optional)" className="p-3 border rounded" />
            <input name="phone" placeholder="Phone" className="p-3 border rounded" required />
            <input name="email" placeholder="Email" className="p-3 border rounded" type="email" required />
            <textarea name="message" placeholder="Tell us about your requirement" className="p-3 border rounded md:col-span-2" rows={5} />
            <button type="submit" className="md:col-span-2 bg-slate-900 text-white px-4 py-3 rounded">Send Enquiry</button>
          </form>

          <div className="mt-8 text-sm text-slate-500">Alternatively call us at <strong>{company.phone}</strong> or email <strong>{company.email}</strong>.</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <div className="font-semibold">{company.name}</div>
            <div className="text-sm text-slate-400 mt-1">{company.address}</div>
          </div>

          <div className="text-sm text-slate-400">
            <div>Phone: {company.phone}</div>
            <div>Email: {company.email}</div>
          </div>

          <div className="text-sm text-slate-400">© {new Date().getFullYear()} {company.name}. All rights reserved.</div>
        </div>
      </footer>

      {/* Notes for the developer / content team */}
      <div className="sr-only">
        {/* This visually-hidden block contains implementation notes for editors. */}
        {/*
          - Replace placeholder hero image with professional photos of your team.
          - Add structured data (JSON-LD) for LocalBusiness and Service to improve SEO.
          - Use server-side contact form or Netlify Forms / Formspree to capture leads.
          - Create individual service pages (e.g., /services/executive-protection) for long-tail SEO.
          - Add testimonials and case studies with real client names (with permission).
        */}
      </div>
    </div>
  );
}


