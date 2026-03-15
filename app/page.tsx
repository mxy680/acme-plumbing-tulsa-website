import Image from "next/image";

export default function Home() {
  return (
    <main className="font-sans text-gray-800">
      {/* Navigation */}
      <nav className="bg-[#0f1f3d] fixed w-full top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.153-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div>
              <span className="text-white font-bold text-lg leading-none block">ACME Plumbing</span>
              <span className="text-amber-400 text-xs">&amp; Heating — Since 1947</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
            <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
            <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
            <a href="#testimonials" className="hover:text-amber-400 transition-colors">Reviews</a>
            <a href="#contact" className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-full font-semibold transition-colors">Call Us</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600"
            alt="Professional plumber working"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1f3d]/90 via-[#0f1f3d]/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 rounded-full px-4 py-1.5 text-amber-400 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
              Serving Tulsa Since 1947
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Tulsa&apos;s Most<br />
              <span className="text-amber-400">Trusted</span><br />
              Plumbers
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Over 75 years of honest, expert plumbing and heating service for Tulsa homes and businesses. We&apos;re only happy when you are — every job comes with our guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9185870195"
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg shadow-amber-500/30 text-center"
              >
                Call (918) 587-0195
              </a>
              <a
                href="#services"
                className="border-2 border-white/40 hover:border-amber-400 text-white hover:text-amber-400 font-semibold px-8 py-4 rounded-full text-lg transition-all text-center"
              >
                Our Services
              </a>
            </div>
            <div className="mt-10 flex gap-8">
              <div className="text-center">
                <div className="text-3xl font-extrabold text-amber-400">75+</div>
                <div className="text-gray-400 text-sm">Years in Business</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extrabold text-amber-400">100%</div>
                <div className="text-gray-400 text-sm">Satisfaction Guarantee</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extrabold text-amber-400">24/7</div>
                <div className="text-gray-400 text-sm">Emergency Service</div>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">Request Service</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-amber-400"
                />
                <select className="w-full bg-[#0f1f3d] border border-white/20 rounded-lg px-4 py-3 text-gray-300 focus:outline-none focus:border-amber-400">
                  <option value="">Select a Service</option>
                  <option>Drain Cleaning</option>
                  <option>Leak Detection</option>
                  <option>Water Heater</option>
                  <option>Hydro Jetting</option>
                  <option>Backflow Testing</option>
                  <option>Pipe Locating</option>
                </select>
                <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg transition-colors">
                  Request a Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">What We Do</span>
            <h2 className="text-4xl font-extrabold text-[#0f1f3d] mt-2 mb-4">Expert Plumbing Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              From routine maintenance to emergency repairs, we handle it all for Tulsa homes and commercial properties.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.153-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                ),
                title: "Drain Cleaning",
                desc: "Clogged drains cleared fast with professional-grade equipment. No mess, no hassle — just results.",
                img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                title: "Leak Detection",
                desc: "State-of-the-art detection technology to find hidden leaks before they become costly disasters.",
                img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  </svg>
                ),
                title: "Hydro Jetting",
                desc: "High-pressure water jetting blasts away grease, scale, and debris for a thorough, long-lasting clean.",
                img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                ),
                title: "Water Heaters",
                desc: "Installation, repair, and replacement of traditional and tankless water heaters. Hot water when you need it.",
                img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                ),
                title: "Pipe Locating",
                desc: "Precision pipe locating services to accurately map underground lines before digging or excavation.",
                img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Backflow Testing",
                desc: "Certified backflow prevention testing and device installation to keep your water supply safe.",
                img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400",
              },
            ].map((service) => (
              <div key={service.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#0f1f3d]/60" />
                  <div className="absolute bottom-4 left-4 text-amber-400">
                    {service.icon}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0f1f3d] text-xl mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#0f1f3d]">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800"
                alt="ACME Plumbing team at work"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-amber-500 rounded-2xl p-6 text-white shadow-xl">
              <div className="text-4xl font-extrabold">1947</div>
              <div className="text-sm font-medium">Proudly Serving Tulsa</div>
            </div>
          </div>
          <div>
            <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">Our Story</span>
            <h2 className="text-4xl font-extrabold text-white mt-2 mb-6">
              75+ Years of Tulsa<br />Plumbing Excellence
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              ACME Plumbing &amp; Heating has been the name Tulsa families and businesses trust since 1947. Three generations later, our commitment hasn&apos;t changed: expert workmanship, honest pricing, and a satisfaction guarantee on every job.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Whether it&apos;s a late-night leak, a commercial plumbing installation, or routine backflow testing, we bring the same care and expertise to every job. We don&apos;t pad invoices. We don&apos;t cut corners. We just do the job right.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Plumbing License", value: "#1659" },
                { label: "Mechanical License", value: "#4347" },
                { label: "Service Area", value: "All of Tulsa" },
                { label: "Guarantee", value: "100% Satisfaction" },
              ].map((item) => (
                <div key={item.label} className="bg-white/10 rounded-xl p-4">
                  <div className="text-amber-400 font-bold">{item.value}</div>
                  <div className="text-gray-400 text-sm">{item.label}</div>
                </div>
              ))}
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-3">Trusted partners &amp; certifications:</p>
              <div className="flex flex-wrap gap-2">
                {["OSHA", "UA Local 430", "Kohler", "Delta", "Rheem", "Sloan"].map((partner) => (
                  <span key={partner} className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-gray-300 text-sm">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Banner */}
      <section className="bg-amber-500 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-white text-center">
            {[
              { title: "Fully Licensed", desc: "State-licensed plumbing and mechanical contractors" },
              { title: "Guaranteed Work", desc: "We guarantee every job — your satisfaction is our priority" },
              { title: "No Hidden Fees", desc: "Honest, upfront pricing. We never pad our invoices" },
              { title: "Emergency Ready", desc: "When you need us most, we show up fast" },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-bold text-xl mb-1">{item.title}</h3>
                <p className="text-amber-100 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">What Customers Say</span>
            <h2 className="text-4xl font-extrabold text-[#0f1f3d] mt-2 mb-4">Real Tulsa Residents, Real Results</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Jeff & Deborah Hughes",
                review: "We have such peace and confidence in knowing when an emergency arises, we can stay relaxed and know it will be well-managed. ACME is our first and only call.",
                rating: 5,
                type: "Residential Customer",
              },
              {
                name: "Tanner H.",
                review: "This place is really amazing. People like them are such a blessing to have in the community. Professional, fast, and genuinely caring about the work they do.",
                rating: 5,
                type: "Residential Customer",
              },
              {
                name: "Steve Newman",
                review: "I have had to use ACME Plumbing 3 times now and they have always done a great job — plus they don't pad their invoices! That kind of honesty is rare.",
                rating: 5,
                type: "Repeat Customer",
              },
            ].map((testimonial) => (
              <div key={testimonial.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-5 italic">&ldquo;{testimonial.review}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#0f1f3d] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-[#0f1f3d] text-sm">{testimonial.name}</div>
                    <div className="text-gray-500 text-xs">{testimonial.type}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
              <h2 className="text-4xl font-extrabold text-[#0f1f3d] mt-2 mb-6">
                Ready to Get Your<br />Problem Solved?
              </h2>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                Give us a call or shoot us an email. We&apos;ll get back to you quickly and get the job done right the first time.
              </p>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0f1f3d]">Phone</div>
                    <a href="tel:9185870195" className="text-amber-500 hover:text-amber-600 text-lg font-bold">(918) 587-0195</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0f1f3d]">Email</div>
                    <a href="mailto:acme@acmeplumbingheating.com" className="text-amber-500 hover:text-amber-600">acme@acmeplumbingheating.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-[#0f1f3d]">Address</div>
                    <div className="text-gray-600">5504 East 9th Street<br />Tulsa, Oklahoma 74112</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="font-bold text-[#0f1f3d] text-xl mb-6">Send Us a Message</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                />
                <textarea
                  rows={4}
                  placeholder="Describe your plumbing issue..."
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 resize-none"
                />
                <button className="w-full bg-[#0f1f3d] hover:bg-[#1a3366] text-white font-bold py-4 rounded-lg transition-colors">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a1528] text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.153-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <span className="text-white font-bold">ACME Plumbing &amp; Heating</span>
              </div>
              <p className="text-sm leading-relaxed">Tulsa&apos;s trusted plumbing and heating experts since 1947. Licensed, guaranteed, and always honest.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                {["Drain Cleaning", "Leak Detection", "Hydro Jetting", "Water Heaters", "Pipe Locating", "Backflow Testing"].map((s) => (
                  <li key={s}><a href="#services" className="hover:text-amber-400 transition-colors">{s}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm">
                <div>(918) 587-0195</div>
                <div>acme@acmeplumbingheating.com</div>
                <div>5504 East 9th Street<br />Tulsa, OK 74112</div>
                <div className="pt-2">
                  <div className="text-xs">Plumbing Lic. #1659 | Mechanical Lic. #4347</div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center text-sm">
            <p>&copy; 2026 ACME Plumbing &amp; Heating. All rights reserved. Serving Tulsa since 1947.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
