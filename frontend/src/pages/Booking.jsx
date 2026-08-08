import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Booking = () => {
  const [formData, setFormData] = useState({
    patientName: '', age: '', gender: 'Male', contactNumber: '', email: '', date: '', timeSlot: ''
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [bookingMessage, setBookingMessage] = useState(null);

  // Dynamic Trigger: Fetch active slots whenever the Date state modifications occur
  useEffect(() => {
    if (formData.date) {
      setLoadingSlots(true);
      setBookingMessage(null);
      axios.get(`http://localhost:5000/api/slots/available?date=${formData.date}`)
        .then((res) => {
          setAvailableSlots(res.data);
          setLoadingSlots(false);
        })
        .catch((err) => {
          console.error("Error loading time slots", err);
          setLoadingSlots(false);
        });
    }
  }, [formData.date]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.timeSlot) {
      alert("Please select a specific time slot to complete booking.");
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/appointments/book', formData);
      setBookingMessage({
        type: 'success',
        text: `Confirmed! Appointment ID: ${response.data.appointmentId}. Check your inbox for confirmation emails.`
      });
      // Clear scheduling fields upon successful booking
      setFormData({ patientName: '', age: '', gender: 'Male', contactNumber: '', email: '', date: '', timeSlot: '' });
      setAvailableSlots([]);
    } catch (error) {
      setBookingMessage({
        type: 'error',
        text: error.response?.data?.message || "Booking transaction failed. Please try again."
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-8">Schedule Your Appointment</h2>
        
        {bookingMessage && (
          <div className={`p-4 rounded-xl mb-6 text-sm font-semibold ${bookingMessage.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {bookingMessage.text}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Patient Full Name</label>
              <input type="text" name="patientName" value={formData.patientName} onChange={handleInputChange} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleInputChange} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Gender Identification</label>
              <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full border border-gray-300 rounded-xl px-4 py-2.5 bg-white focus:ring-2 focus:ring-blue-500">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Number</label>
              <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleInputChange} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="border-t border-gray-100 pt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">1. Select Appointment Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleInputChange} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 mb-4 focus:ring-2 focus:ring-blue-500" />
          </div>

          {formData.date && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">2. Choose Available Time Slot</label>
              {loadingSlots ? (
                <p className="text-sm text-gray-500 animate-pulse">Loading verified open slots...</p>
              ) : availableSlots.length === 0 ? (
                <p className="text-sm text-amber-600 font-medium bg-amber-50 p-3 rounded-xl border border-amber-200">No slots available or generated for this date. Try another day.</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {availableSlots.map((slot) => (
                    <button type="button" key={slot._id} onClick={() => setFormData({ ...formData, timeSlot: slot.time })} className={`py-2.5 px-4 text-sm font-medium rounded-xl border text-center transition ${formData.timeSlot === slot.time ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'}`}>
                      {slot.time}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition shadow-lg text-lg">
            Complete Appointment Schedule
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;