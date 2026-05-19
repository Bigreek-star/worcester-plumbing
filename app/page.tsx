import { Wrench, Droplets } from 'lucide-react';

export default function WorcesterPlumbingWebsite() {
  const services = [
    {
      title: 'Emergency Plumbing Call Outs',
      description:
        'Fast response plumbing support across Worcester and surrounding areas for leaks, burst pipes, flooding, and urgent repairs.',
    },
    {
      title: 'Boiler Breakdowns',
      description:
        'Quick diagnosis and repairs for faulty boilers, no heating, no hot water, pressure issues, and system faults.',
    },
    {
      title: 'Boiler Installations',
      description:
        'Professional boiler replacements and new installations with reliable, energy-efficient systems for homes and landlords.',
    },
    {
      title: 'Blocked Drains & Toilets',
      description:
        'Effective solutions for blocked sinks, toilets, showers, and drainage problems.',
    },
    {
      title: 'Leaks & Burst Pipes',
      description:
        'Rapid repairs for water leaks, dripping pipes, and burst plumbing emergencies.',
    },
    {
      title: 'Bathroom Plumbing',
      description:
        'Repairs and installations for taps, showers, toilets, baths, basins, and bathroom pipework.',
    },
    {
      title: 'Radiators & Heating',
      description:
        'Radiator repairs, replacements, bleeding, and central heating maintenance.',
    },
    {
      title: 'General Plumbing Repairs',
      description:
        'Reliable plumbing maintenance and repairs for homes, landlords, and local businesses.',
    },
  ];

  return (
    <div className="min-h-screen bg-blue-50 text-slate-800">
      <header className="relative overflow-hidden bg-blue-900 text-white shadow-lg">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1600&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-blue-950/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex flex-col items-center text-center gap-4 mb-4">
                <div className="bg-white p-4 rounded-2xl shadow-lg">
                  <Droplets className="w-10 h-10 text-blue-700" />
                </div>
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
                    Worcester Emergency Plumbing
                  </h1>
                  <div className="flex items-center justify-center gap-2 mt-2 text-blue-200 font-medium">
                    <Wrench className="w-4 h-4" />
                    <span>24/7 Plumbing & Heating Specialists</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-lg text-slate-300 max-w-2xl text-center mx-auto">
                Emergency plumbing services, boiler repairs, installations, and heating solutions across Worcester and surrounding areas.
              </p>
            </div>

            <div className="bg-blue-600 px-8 py-6 rounded-3xl shadow-2xl text-center">
              <p className="uppercase tracking-widest text-sm font-semibold">
                24/7 Emergency Call Outs
              </p>
              <a
                href="tel:07542832555"
                className="block text-4xl lg:text-5xl font-extrabold mt-2 hover:scale-105 transition-transform"
              >
                07542 832555
              </a>
            </div>
          </div>

          <nav className="mt-8 flex gap-6 text-lg font-medium">
            <a href="#services" className="hover:text-blue-300 transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-blue-300 transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-blue-300 transition-colors">
              Contact
            </a>
            <a href="#privacy-policy" className="hover:text-blue-300 transition-colors">
              Privacy Policy
            </a>
          </nav>
        </div>
      </header>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold text-sm uppercase tracking-wide">
              Trusted Local Plumber in Worcester
            </span>
            <h2 className="text-5xl font-bold mt-6 leading-tight">
              Fast, Reliable Plumbing & Heating Services
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Whether you have a boiler breakdown, burst pipe, leaking tap, blocked drain, or heating issue, we provide dependable plumbing services throughout Worcester. We focus on fast response times, honest pricing, and quality workmanship.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:07542832555"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg transition-all"
              >
                Call Now
              </a>
              <a
                href="#services"
                className="border border-slate-300 hover:border-slate-500 px-8 py-4 rounded-2xl font-semibold text-lg transition-all"
              >
                View Services
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-3xl font-bold">24/7</h3>
              <p className="mt-3 text-slate-300">
                Emergency plumbing call out availability.
              </p>
            </div>

            <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-3xl font-bold">Local</h3>
              <p className="mt-3 text-blue-100">
                Worcester based plumbing and heating support.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h3 className="text-3xl font-bold">Boilers</h3>
              <p className="mt-3 text-slate-600">
                Repairs, servicing, and new installations.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h3 className="text-3xl font-bold">Heating</h3>
              <p className="mt-3 text-slate-600">
                Central heating and radiator solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold">Our Plumbing & Heating Services</h2>
            <p className="mt-4 text-lg text-slate-600">
              Professional plumbing and heating services throughout Worcester for residential and landlord properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-14">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-blue-100"
              >
                <h3 className="text-2xl font-bold leading-snug">{service.title}</h3>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">Why Choose Us?</h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            We provide responsive plumbing and heating services with a focus on customer satisfaction, clear communication, and reliable workmanship. From emergency call outs to planned boiler installations, we aim to deliver a professional and stress-free experience.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
            <div className="bg-blue-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold">Fast Response</h3>
              <p className="mt-3 text-slate-600">
                Quick attendance for emergency plumbing issues across Worcester.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold">Transparent Pricing</h3>
              <p className="mt-3 text-slate-600">
                Honest and competitive pricing with no unnecessary work.
              </p>
            </div>

            <div className="bg-blue-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold">Quality Workmanship</h3>
              <p className="mt-3 text-slate-600">
                Reliable plumbing and heating solutions completed to a high standard.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">Need an Emergency Plumber?</h2>
          <p className="mt-5 text-xl text-slate-300">
            Call now for fast and reliable plumbing and boiler services in Worcester.
          </p>

          <a
            href="tel:07542832555"
            className="inline-block mt-10 bg-blue-600 hover:bg-blue-700 px-10 py-6 rounded-3xl text-5xl font-extrabold shadow-2xl transition-all"
          >
            07542 832555
          </a>
        </div>
      </section>

      <section id="privacy-policy" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold">Privacy Policy</h2>
          <p className="mt-6 text-slate-600 leading-relaxed">
            This Privacy Policy explains how Worcester Emergency Plumbing collects, uses, and protects your information when you contact us or use our services.
          </p>

          <div className="space-y-10 mt-10">
            <div>
              <h3 className="text-2xl font-bold">Information We Collect</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                We may collect your name, phone number, address, email address, and details relating to your plumbing or heating enquiry.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">How We Use Your Information</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                Your information is used to respond to enquiries, provide plumbing and heating services, arrange appointments, and communicate regarding ongoing work.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">Data Protection</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                We take reasonable steps to keep your personal information secure and do not sell your personal data to third parties.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">Your Rights</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                You may request access to, correction of, or deletion of your personal information by contacting us directly.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">Contact Information</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                For any questions regarding this Privacy Policy or your personal data, please call 07542 832555.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-blue-950 text-blue-100 py-8 text-center">
        <p>
          © 2026 Worcester Emergency Plumbing. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
