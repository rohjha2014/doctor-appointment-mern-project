// src/pages/AdminDashboard.jsx
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext'; // Brings in global login status (token, logout)
import { useNavigate } from 'react-router-dom';     // Tool to redirect users to other pages
import axios from 'axios';                          // Tool to make HTTP requests to our Node backend

const AdminDashboard = () => {
  // ==========================================
  // 1. EXTRACT GLOBAL STATE FROM CONTEXT
  // ==========================================
  const { adminToken, logout, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();

  // ==========================================
  // 2. COMPONENT STATE MANAGEMENT (MEMORY)
  // ==========================================
  // Tracks which tab is currently highlighted and viewed ('Overview', 'Manage Slots', etc.)
  const [activeTab, setActiveTab] = useState('Overview');

  // Stores the list of appointments fetched from MongoDB
  const [appointments, setAppointments] = useState([]);
  
  // Toggles a visual loading state text while waiting for backend responses
  const [loading, setLoading] = useState(false);

  // Form states for generating fresh time slots
  const [slotDate, setSlotDate] = useState('');
  const [slotTimes, setSlotTimes] = useState('09:00 AM, 10:00 AM, 11:00 AM, 02:00 PM, 03:00 PM');
  
  // Stores success or error messages to display on screen after a form submission
  const [slotMessage, setSlotMessage] = useState('');

  // ==========================================
  // 3. SIDE EFFECTS (useEffect)
  // ==========================================
  
  // TRIGGER A: Security Guardrail
  // Fires instantly when the page loads. If you are not a logged-in admin, it kicks you to the login page.
  useEffect(() => {
    if (!isAdmin) { 
      navigate('/admin-login'); 
    }
  }, [isAdmin, navigate]);

  // TRIGGER B: Dynamic Data Loader
  // Fires whenever the 'activeTab' changes. If the admin clicks "Appointments", it auto-fetches rows from MongoDB.
  useEffect(() => {
    if (activeTab === 'Appointments' && adminToken) {
      setLoading(true);
      
      // Make a secure GET request, sending our JWT token in the headers for verification
      axios.get('http://localhost:5000/api/appointments', {
        headers: { Authorization: `Bearer ${adminToken}` }
      })
      .then(res => {
        setAppointments(res.data); // Save the backend array directly into our 'appointments' state
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data", err);
        setLoading(false);
      });
    }
  }, [activeTab, adminToken]);

  // ==========================================
  // 4. HANDLER FUNCTIONS (BUSINESS LOGIC)
  // ==========================================
  
  // Processes the Admin form for generating time slots
  const handleSlotGeneration = async (e) => {
    e.preventDefault(); // Prevents the browser from reloading the entire web page
    setSlotMessage('');
    
    try {
      // Takes a string like "09:00 AM, 10:00 AM", splits it by commas, and removes blank spaces
      const timeArray = slotTimes.split(',').map(t => t.trim());
      
      // Send the date and the parsed array of times to our backend
      await axios.post('http://localhost:5000/api/slots', 
        { date: slotDate, times: timeArray },
        { headers: { Authorization: `Bearer ${adminToken}` } }
      );
      
      setSlotMessage('Time slots mapped and deployed successfully!');
      setSlotDate(''); // Clear date input field upon success
    } catch (err) {
      setSlotMessage('Failed to initialize slots.');
    }
  };

  // Guard execution block: If not an admin, render absolutely nothing while redirect triggers
  if (!isAdmin) return null;

  // ==========================================
  // 5. USER INTERFACE RENDERING (JSX)
  // ==========================================
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8">
      
      {/* LEFT COLUMN: Sidebar Navigation Controls */}
      <div className="md:w-1/4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-fit gap-6">
        <div className="space-y-2">
          <h3 className="font-black text-gray-800 text-lg mb-4 px-2">Console Operations</h3>
          
          {/* Maps through our tab names to dynamically create standard HTML buttons */}
          {['Overview', 'Manage Slots', 'Appointments', 'Offline Entry'].map(tab => (
            <button 
              key={tab} 
              onClick={() => { 
                setActiveTab(tab);    // Changes the state view on click
                setSlotMessage('');   // Automatically wipes out old status messages
              }} 
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition ${activeTab === tab ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {/* Terminate Session Action Button */}
        <button onClick={logout} className="w-full bg-red-50 text-red-600 font-bold py-2.5 rounded-xl text-sm hover:bg-red-100 transition">
          Terminate Session (Logout)
        </button>
      </div>

      {/* RIGHT COLUMN: The Dynamic Workspace Area */}
      <div className="md:w-3/4 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 min-h-[400px]">
        
        {/* TAB 1 VISUAL CONTROL: OVERVIEW STATS */}
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Operational Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-6 rounded-2xl">
                <span className="block text-2xl font-black text-blue-700">{appointments.length}</span>
                <span className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Total Bookings</span>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl"><span className="block text-2xl font-black text-amber-700">8</span><span className="text-xs text-amber-600 font-semibold uppercase tracking-wider">Awaiting Evaluation</span></div>
              <div className="bg-emerald-50 p-6 rounded-2xl"><span className="block text-2xl font-black text-emerald-700">16</span><span className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">Completed Sessions</span></div>
            </div>
          </div>
        )}

        {activeTab === 'Manage Slots' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Generate & Open Time Slots</h2>
            
            {/* Displaying slotMessage status alert updates on screen */}
            {slotMessage && (
              <div className="p-3 bg-green-50 text-green-700 text-sm font-semibold rounded-xl border border-green-200">
                {slotMessage}
              </div>
            )}
            
            <form onSubmit={handleSlotGeneration} className="space-y-4 pt-2">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Target Calendar Date</label>
                <input type="date" value={slotDate} onChange={(e) => setSlotDate(e.target.value)} required className="w-full max-w-xs border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Target Timing Formats (Comma Separated)</label>
                <input type="text" value={slotTimes} onChange={(e) => setSlotTimes(e.target.value)} required className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500" />
              </div>
              <button type="submit" className="bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-blue-700 transition shadow">
                Publish Live Slots
              </button>
            </form>
          </div>
        )}

        {/* TAB 3 VISUAL CONTROL: LIVE MONGO QUEUE TABLE */}
        {activeTab === 'Appointments' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Active Patient Queue</h2>
            {loading ? (
              <p className="text-gray-500 animate-pulse">Fetching active queue...</p>
            ) : appointments.length === 0 ? (
              <p className="text-gray-500 text-sm bg-gray-50 p-4 rounded-xl border">No appointments found in the database system yet.</p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-gray-100">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 font-semibold">
                      <th className="p-4">ID</th>
                      <th className="p-4">Patient Name</th>
                      <th className="p-4">Contact</th>
                      <th className="p-4">Schedule Window</th>
                      <th className="p-4">Mode</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 text-gray-600">
                    {/* Loops over the fetched appointments array to inject raw table data rows layout dynamically */}
                    {appointments.map((apt) => (
                      <tr key={apt._id} className="hover:bg-gray-50 transition">
                        <td className="p-4 font-mono font-bold text-blue-600">{apt.appointmentId}</td>
                        <td className="p-4 font-semibold text-gray-800">
                          {apt.patient?.patientName} 
                          <span className="text-xs font-normal text-gray-400"> ({apt.patient?.age} y/o, {apt.patient?.gender})</span>
                        </td>
                        <td className="p-4 text-xs font-mono">{apt.patient?.contactNumber}</td>
                        <td className="p-4 text-xs">{new Date(apt.date).toLocaleDateString()} @ <span className="font-semibold text-gray-700">{apt.timeSlot}</span></td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full font-medium text-xs ${apt.bookingType === 'Online' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                            {apt.bookingType}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 4 VISUAL CONTROL: OFFLINE DIRECT ENTRY FORM HANDLER */}
        {activeTab === 'Offline Entry' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Process Offline Manual Entry</h2>
              <p className="text-gray-500 text-sm mt-1">Register walk-in patients directly into the live clinic database ecosystem.</p>
            </div>

            {slotMessage && (
              <div className={`p-4 rounded-xl text-sm font-semibold ${slotMessage.includes('successfully') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                {slotMessage}
              </div>
            )}

            {/* Manual Form Submission Block */}
            <form onSubmit={async (e) => {
              e.preventDefault();
              setSlotMessage('');
              
              const target = e.target;
              // Reads the text inside each input field safely using their custom names
              const offlinePayload = {
                patientName: target.pName.value,
                age: target.pAge.value,
                gender: target.pGender.value,
                contactNumber: target.pContact.value,
                email: target.pEmail.value,
                date: target.pDate.value,
                timeSlot: target.pSlot.value,
              };

              try {
                const response = await axios.post('http://localhost:5000/api/appointments/offline', offlinePayload, {
                  headers: { Authorization: `Bearer ${adminToken}` }
                });
                setSlotMessage(`Walk-in processed successfully! Token Generated: ${response.data.appointmentId}`);
                target.reset(); // Empties all the form input boxes clean upon success
              } catch (err) {
                setSlotMessage(err.response?.data?.message || 'Transaction failed. Verify if time slot exists and is open.');
              }
            }} className="space-y-4 max-w-2xl bg-gray-50 p-6 rounded-2xl border border-gray-100">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Patient Full Name</label>
                  <input type="text" name="pName" required className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Age</label>
                  <input type="number" name="pAge" required className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Gender</label>
                  <select name="pGender" className="w-full border border-gray-300 rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500">
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Contact Number</label>
                  <input type="tel" name="pContact" required className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Email Address</label>
                <input type="email" name="pEmail" required className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-200">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Target Date</label>
                  <input type="date" name="pDate" required className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Desired Slot (e.g., 09:00 AM)</label>
                  <input type="text" name="pSlot" placeholder="09:00 AM" required className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <button type="submit" className="w-full bg-gray-950 text-white font-bold py-2.5 rounded-xl hover:bg-gray-800 transition shadow text-sm">
                Authorize & Check-In Walk-In Patient
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;