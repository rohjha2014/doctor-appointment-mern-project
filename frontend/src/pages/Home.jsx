import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Crisp Vector Graphics Packs
import { 
  FaGraduationCap, FaAward, FaCalendarCheck, 
  FaRegEnvelope, FaStar, FaQuoteLeft, FaShieldAlt,
  FaWhatsapp 
} from 'react-icons/fa';
import { MdVerifiedUser, MdAccessTime } from 'react-icons/md';
import { FiPhoneCall } from 'react-icons/fi';

const Home = () => {
  // Initialize Scroll Animations
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="w-full bg-slate-50 text-slate-800 min-h-screen font-sans relative">
      
      {/* FLOATING WHATSAPP INSTANT CHAT CONNECTION */}
      <a 
        href="https://wa.me/15558392001?text=Hello%20MediClinic,%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:bg-emerald-600 active:scale-95 transition-all duration-200 flex items-center justify-center text-2xl"
        title="Chat with our front desk on WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {/* =========================================================
          1. HERO SECTION WITH DOCTOR PORTRAIT
         ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white py-20 px-6 lg:px-16">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Viewport */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left" data-aos="fade-right">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
              <MdVerifiedUser className="text-sm text-emerald-400 animate-pulse" /> Direct Specialist Registry
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Elite Medical Care, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                When You Need It.
              </span>
            </h1>
            <p className="text-sm md:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Connect seamlessly with Metropolis’s leading internal medicine clinic. Lock in priority clinical check-ins and expect transparent healthcare operations from point of care.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <Link to="/book" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-blue-600/20 hover:bg-blue-500 hover:shadow-blue-500/30 transition transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2">
                <FaCalendarCheck /> Book Appointment Now
              </Link>
              <Link to="/about" className="bg-slate-800/80 text-slate-200 border border-slate-700 font-semibold px-8 py-4 rounded-xl hover:bg-slate-800 hover:text-white transition text-center backdrop-blur-sm">
                Clinical Background
              </Link>
            </div>
          </div>

          {/* Hero Right: Medical Portrait Asset */}
          <div className="lg:col-span-5 relative flex justify-center" data-aos="fade-left">
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl bg-gradient-to-b from-blue-600 to-indigo-900">
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80" 
                alt="Dr. Alex Bennett Medical Portrait" 
                className="w-full h-full object-cover object-top mix-blend-luminosity hover:mix-blend-normal transition duration-500 cursor-zoom-in"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent p-6 text-center">
                <h4 className="font-bold text-white text-lg">Dr. Alex Bennett, MD</h4>
                <p className="text-xs text-blue-300 font-medium">Chief Internal Medicine Consultant</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================
          2. DETAILED CLINICAL PROFILE SECTION
         ========================================================= */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex justify-center" data-aos="zoom-in">
          <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-md border border-slate-100 bg-white p-4">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80" 
              alt="Clinic Diagnostics Operation" 
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <div className="flex gap-4 items-center justify-around text-center pt-2">
              <div><span className="block font-black text-blue-600 text-xl">14+ Yrs</span><span className="text-[10px] text-slate-400 font-bold uppercase">Experience</span></div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div><span className="block font-black text-blue-600 text-xl">Johns Hopkins</span><span className="text-[10px] text-slate-400 font-bold uppercase">Alumnus</span></div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6" data-aos="fade-left">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Clinical Background & Credentials</h2>
          <p className="text-slate-600 leading-relaxed text-sm md:text-base">
            Dr. Bennett operates an advanced general practice dedicated to preventative screenings and metabolic management. He pairs traditional primary diagnostic workflows with real-time digital access pipelines to provide efficient patient triage.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex gap-4 items-start p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><FaGraduationCap className="text-lg" /></div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Board Certification</h4>
                <p className="text-xs text-slate-500 mt-0.5">American Board of Internal Medicine</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg"><FaAward className="text-lg" /></div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Distinctions</h4>
                <p className="text-xs text-slate-500 mt-0.5">Top Regional Physician Award (2025)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. CORE PRACTICE FEATURES (HOVER CARDS INTERACTIVITY)
         ========================================================= */}
      <section className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Practice Deliverables</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">Systemized components designed to streamline clinic workflows and access.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Real-Time Bookings", icon: <FaCalendarCheck />, color: "bg-blue-50 text-blue-600", desc: "Instant ledger validation prevents double-booking issues across the patient schedule." },
            { title: "Secure Data Layers", icon: <FaShieldAlt />, color: "bg-indigo-50 text-indigo-600", desc: "Protected electronic registration keeps historical logs confidential." },
            { title: "Immediate Despatch", icon: <FaRegEnvelope />, color: "bg-sky-50 text-sky-600", desc: "Digital tracking receipts are fired automatically to the physician and patient terminals." }
          ].map((feat, index) => (
            <div 
              key={index} 
              data-aos="fade-up" 
              data-aos-delay={index * 150}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-2xl hover:border-blue-500/20 transition-all duration-300 transform hover:-translate-y-1.5 group cursor-default"
            >
              <div className={`w-12 h-12 ${feat.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300`}>
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feat.title}</h3>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          4. PATIENT TESTIMONIALS SECTION
         ========================================================= */}
      <section className="bg-slate-100 py-24 px-6 mt-12 transition-colors duration-300">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-black tracking-tight text-slate-900">Patient Endorsements</h2>
            <p className="text-slate-500 max-w-xl mx-auto text-sm">Verified testimonials extracted directly from annual post-care clinical audits.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Robert J.", role: "Chronic Care Patient", quote: "The automated scheduling system completely removes the frustration of clinic waitlists. Highly efficient workflow." },
              { name: "Elena K.", role: "Preventative Consult", quote: "Dr. Bennett takes structural tracking seriously. The email receipt contained my tracking parameters clearly." },
              { name: "Marcus L.", role: "Corporate Wellness Exec", quote: "Fast check-in configurations. The administrative desk registered my direct walk-in entry instantly." }
            ].map((test, idx) => (
              <div 
                key={idx} 
                data-aos="zoom-in-up" 
                data-aos-delay={idx * 100}
                className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm relative flex flex-col justify-between"
              >
                <FaQuoteLeft className="text-3xl text-slate-200 absolute top-4 right-4 pointer-events-none" />
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => <FaStar key={i} className="text-xs" />)}
                  </div>
                  <p className="text-slate-600 text-sm italic leading-relaxed">"{test.quote}"</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-600 uppercase">
                    {test.name[0]}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">{test.name}</h5>
                    <p className="text-[10px] text-slate-400">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. OPERATIONAL SCHEDULE & TRIAGE BLOCK
         ========================================================= */}
      <section className="max-w-4xl mx-auto px-6 py-24" data-aos="fade-up">
        <div className="bg-slate-950 text-white p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-800 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2"><MdAccessTime className="text-blue-400" /> Operating Schedules</h2>
            <p className="text-slate-400 text-xs mb-4">Direct slot management is functional during standard clinic operation windows.</p>
            <div className="space-y-2 text-xs border-t border-slate-800 pt-4 font-mono">
              <div className="flex justify-between"><span className="text-slate-400">Mon — Fri:</span><span>09:00 AM — 05:00 PM</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Saturday:</span><span>10:00 AM — 02:00 PM</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Sunday:</span><span className="text-red-400 font-medium">Closed</span></div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-3">
            <h3 className="font-bold text-sm">Need Direct Triage Support?</h3>
            <p className="text-slate-400 text-xs">Call our internal registry desk to configure direct emergency arrivals.</p>
            <span className="text-xl font-black text-blue-400 flex items-center justify-center gap-2"><FiPhoneCall /> +1 (555) 839-2001</span>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;