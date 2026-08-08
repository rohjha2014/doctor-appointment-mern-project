// src/pages/About.jsx
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Professional Icon System
import { FaGraduationCap, FaAward, FaStethoscope, FaUserCheck, FaHandHoldingHeart } from 'react-icons/fa';
import { MdOutlineVerified } from 'react-icons/md';

const About = () => {
  // Initialize scroll animations specifically for this page layout
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      
      {/* 1. MINIMALIST PAGE HEADER */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 pointer-events-none blur-3xl rounded-full transform -translate-y-12"></div>
        <div className="max-w-4xl mx-auto space-y-3 relative z-10" data-aos="fade-down">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            Clinical Leadership
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">
            About Dr. Alex Bennett, MD
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto font-medium">
            Discover the medical philosophy, qualifications, and core research guiding our clinical workflows.
          </p>
        </div>
      </section>

      {/* 2. CHIEF PROFILE & PHILOSOPHY GRID */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Aspect: High-End Secondary Clinical Image */}
        <div className="lg:col-span-5" data-aos="fade-right">
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/60 bg-white p-3 transform hover:scale-[1.01] transition duration-300">
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80" 
              alt="Medical Consultation Setup" 
              className="w-full h-80 object-cover rounded-xl"
            />
            <div className="absolute top-6 left-6 bg-slate-900/90 text-white text-xs px-3 py-1.5 rounded-lg font-bold backdrop-blur-sm border border-white/10 flex items-center gap-1.5">
              <MdOutlineVerified className="text-emerald-400 text-sm" /> Registered Practitioner
            </div>
          </div>
        </div>

        {/* Right Aspect: Narrative Copy Layout */}
        <div className="lg:col-span-7 space-y-6" data-aos="fade-left">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
            <FaStethoscope /> Medical Practice Overview
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            A Patient-First Philosophy Rooted in Modern Clinical Science
          </h2>
          <div className="text-slate-600 space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              Dr. Alex Bennett brings over 14 years of diversified clinical experience operating across premium internal medicine sectors. Graduating with stellar academic honors from the **Johns Hopkins School of Medicine**, his core tenure balances acute symptom evaluation with data-backed preventative wellness pathways.
            </p>
            <p>
              Our operations completely reject the fragmented approach of traditional clinics. We firmly believe that securing robust healthcare interaction should be a frictionless experience, which is why we heavily back our care plans with seamless digital scheduling ecosystems.
            </p>
          </div>

          {/* Core Values Quick Row */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
              <FaUserCheck className="text-blue-500 text-base flex-shrink-0" /> Clear Patient Communication
            </div>
            <div className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
              <FaHandHoldingHeart className="text-indigo-500 text-base flex-shrink-0" /> Evidence-Based Treatment
            </div>
          </div>
        </div>
      </section>

      {/* 3. PREMIUM CREDENTIALS TIMELINE LAYOUT */}
      <section className="bg-slate-100/80 border-t border-b border-slate-200/50 py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Professional Credentials</h3>
            <p className="text-slate-500 text-xs md:text-sm">Verified background milestones and board registry track records.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Box 1: Academic Milestones */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6" data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl text-lg"><FaGraduationCap /></div>
                <h4 className="font-bold text-slate-900 text-lg">Education & Board Registry</h4>
              </div>
              <ul className="space-y-4 text-xs md:text-sm text-slate-600">
                <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-blue-500 before:rounded-full">
                  <strong className="text-slate-900">MD — Internal Medicine</strong> <br />
                  Johns Hopkins University School of Medicine (Honors Placement)
                </li>
                <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-blue-500 before:rounded-full">
                  <strong className="text-slate-900">Clinical Residency Training</strong> <br />
                  Medical Center of Atlantic General Healthcare Networks
                </li>
                <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-blue-500 before:rounded-full">
                  <strong className="text-slate-900">Certified Board Member</strong> <br />
                  Active Registry — American Board of Internal Medicine (ABIM)
                </li>
              </ul>
            </div>

            {/* Box 2: Accolades & Industry Output */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6" data-aos="fade-up" data-aos-delay="200">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl text-lg"><FaAward /></div>
                <h4 className="font-bold text-slate-900 text-lg">Distinctions & Achievements</h4>
              </div>
              <ul className="space-y-4 text-xs md:text-sm text-slate-600">
                <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-indigo-500 before:rounded-full">
                  <strong className="text-slate-900">Top Regional General Physician Award</strong> <br />
                  Recognized for exceptional healthcare delivery benchmarks (2023, 2025)
                </li>
                <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-indigo-500 before:rounded-full">
                  <strong className="text-slate-900">Published Research Contributor</strong> <br />
                  Author of 15+ peer-reviewed papers focusing on early metabolic tracking
                </li>
                <li className="relative pl-5 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-indigo-500 before:rounded-full">
                  <strong className="text-slate-900">Digital Care Advisory Panel</strong> <br />
                  Active advisor for healthcare accessibility software implementation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;