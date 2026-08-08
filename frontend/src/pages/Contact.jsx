// src/pages/Contact.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Professional Icon Set
import { FaRegEnvelope, FaMapMarkerAlt, } from 'react-icons/fa';
import { FiPhoneCall, FiSend } from 'react-icons/fi';
import { MdOutlineSupportAgent, MdOutlineMarkEmailRead } from 'react-icons/md';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);

  // Initialize scroll animations for form entry layouts
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    try {
      const response = await axios.post('http://localhost:5000/api/contact', { name, email, message });
      setStatus({ type: 'success', text: response.data.message });
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      setStatus({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to deliver message. Check terminal.' 
      });
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      
      {/* 1. PREMIUM COHESIVE HEADER */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 pointer-events-none blur-3xl rounded-full transform translate-y-12"></div>
        <div className="max-w-4xl mx-auto space-y-3 relative z-10" data-aos="fade-down">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            Inquiry Registry
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">
            Connect With Our Desk
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto font-medium">
            Have questions regarding clinical schedules, administrative processes, or records? Reach out below.
          </p>
        </div>
      </section>

      {/* 2. CORE WORKSPACE: INFO vs FORM GRID */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Premium Contact Information Cards */}
        <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <MdOutlineSupportAgent className="text-blue-600 text-3xl" /> Direct Channels
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Skip traditional telephone loops. Reach out through our direct office links below for response windows within 24 operational hours.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            {/* Address Box */}
            <div className="flex gap-4 p-5 bg-white rounded-xl border border-slate-200/60 shadow-sm transform hover:scale-[1.01] transition duration-200">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl h-fit text-lg"><FaMapMarkerAlt /></div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Facility Location</h4>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-600 mt-1 leading-relaxed">492 Medical Plaza Drive, Metropolis, NY 10012</p>
              </div>
            </div>

            {/* Email Box */}
            <div className="flex gap-4 p-5 bg-white rounded-xl border border-slate-200/60 shadow-sm transform hover:scale-[1.01] transition duration-200">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl h-fit text-lg"><FaRegEnvelope /></div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Email Registry</h4>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-600 mt-1 font-mono">support@mediclinic.com</p>
              </div>
            </div>

            {/* Phone Box */}
            <div className="flex gap-4 p-5 bg-white rounded-xl border border-slate-200/60 shadow-sm transform hover:scale-[1.01] transition duration-200">
              <div className="p-3 bg-sky-50 text-sky-600 rounded-xl h-fit text-lg"><FiPhoneCall /></div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Direct Desk Line</h4>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-600 mt-1 font-mono">+1 (555) 839-2001</p>
              </div>
            </div>
          </div>

          {/* Clean Mock Map Viewport placeholder */}
          <div className="bg-slate-200/60 w-full h-44 rounded-xl flex flex-col items-center justify-center text-slate-400 font-bold text-xs tracking-wider border border-slate-300 shadow-inner select-none p-4 text-center">
            <FaMapMarkerAlt className="text-2xl text-slate-300 mb-2 animate-bounce" />
            INTEGRATED CLINICAL INTERACTIVE MAP MODULE <br />
            <span className="font-normal text-[10px] text-slate-400/80 mt-1">Satellite Navigation Sync Active</span>
          </div>
        </div>

        {/* Right Column: Premium Floating Inquiry Form */}
        <div className="lg:col-span-7" data-aos="fade-left">
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/60 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <MdOutlineMarkEmailRead className="text-indigo-600" /> Send an Instant Secure Message
              </h3>
              <p className="text-xs text-slate-400 mt-1">Your data routes across secure layers directly to our front desk panel.</p>
            </div>
            
            {status && (
              <div className={`p-4 rounded-xl text-sm font-semibold border ${status.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                {status.text}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Your Full Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                  placeholder="John Doe"
                  className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all duration-200" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  placeholder="johndoe@example.com"
                  className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all duration-200" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Message Details</label>
                <textarea 
                  rows="5" 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)} 
                  required 
                  placeholder="Type the detailed parameters of your clinical or operational inquiry here..."
                  className="w-full border border-slate-200 bg-slate-50/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all duration-200" 
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-500 active:scale-[0.99] transition-all duration-200 shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group text-sm"
              >
                <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Submit Form Inquiry
              </button>
            </form>
          </div>
        </div>

      </section>

    </div>
  );
};

export default Contact;