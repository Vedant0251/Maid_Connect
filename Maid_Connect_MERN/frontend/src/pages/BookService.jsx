import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { Calendar, Clock, MapPin, Search, CheckCircle } from 'lucide-react';

const BookService = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialService = queryParams.get('service');

  const [formData, setFormData] = useState({
    customerName: '', customerContact: '',
    bookingAddress: { roomNo: '', building: '', street: '', area: '', district: '', state: '', pincode: '' },
    servicesRequested: initialService ? [initialService.charAt(0).toUpperCase() + initialService.slice(1)] : [],
    scheduledDate: '', timeSlot: '', assignedMaid: null
  });

  const [maids, setMaids] = useState([]);
  const [searching, setSearching] = useState(false);
  const [success, setSuccess] = useState(false);

  const services = ['Cooking', 'Cleaning', 'Washing', 'JAPA', 'Full-Day', 'Nanny'];
  const timeSlots = ['8 AM - 10 AM', '10 AM - 12 PM', '12 PM - 2 PM', '2 PM - 4 PM', '4 PM - 6 PM', '6 PM - 8 PM'];

  const searchMaids = async () => {
    if (!formData.bookingAddress.pincode) return;
    setSearching(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/maids/search?pincode=${formData.bookingAddress.pincode}&service=${formData.servicesRequested[0] || ''}`);
      setMaids(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setSearching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/bookings/create', formData);
      setSuccess(true);
    } catch (error) {
      alert('Booking failed');
    }
  };

  const toggleService = (s) => {
    const updated = formData.servicesRequested.includes(s)
      ? formData.servicesRequested.filter(item => item !== s)
      : [...formData.servicesRequested, s];
    setFormData({ ...formData, servicesRequested: updated });
  };

  if (success) return (
    <div className="max-w-md mx-auto text-center py-20">
      <CheckCircle className="w-20 h-20 text-indigo-500 mx-auto mb-6" />
      <h2 className="text-3xl font-bold mb-4">Booking Confirmed!</h2>
      <p className="text-gray-600 mb-8">We have received your request. A helper will be assigned and notified shortly.</p>
      <button onClick={() => window.location.href = '/'} className="bg-indigo-600 text-white px-8 py-3 rounded-lg">Back to Home</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">Service Booking Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-lg" required value={formData.customerName} onChange={e => setFormData({ ...formData, customerName: e.target.value })} />
            <input type="tel" placeholder="Contact Number" className="w-full p-3 border rounded-lg" required value={formData.customerContact} onChange={e => setFormData({ ...formData, customerContact: e.target.value })} />
          </div>
          
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-dashed">
            <label className="font-bold text-gray-700 flex items-center"><MapPin className="w-4 h-4 mr-2" /> Service Location</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <input type="text" placeholder="Room No" className="p-2 border rounded-md text-sm" required value={formData.bookingAddress.roomNo} onChange={e => setFormData({ ...formData, bookingAddress: { ...formData.bookingAddress, roomNo: e.target.value } })} />
              <input type="text" placeholder="Building" className="p-2 border rounded-md text-sm" required value={formData.bookingAddress.building} onChange={e => setFormData({ ...formData, bookingAddress: { ...formData.bookingAddress, building: e.target.value } })} />
              <input type="text" placeholder="Street" className="p-2 border rounded-md text-sm" required value={formData.bookingAddress.street} onChange={e => setFormData({ ...formData, bookingAddress: { ...formData.bookingAddress, street: e.target.value } })} />
              <input type="text" placeholder="Area" className="p-2 border rounded-md text-sm" required value={formData.bookingAddress.area} onChange={e => setFormData({ ...formData, bookingAddress: { ...formData.bookingAddress, area: e.target.value } })} />
              <input type="text" placeholder="District" className="p-2 border rounded-md text-sm" required value={formData.bookingAddress.district} onChange={e => setFormData({ ...formData, bookingAddress: { ...formData.bookingAddress, district: e.target.value } })} />
              <input type="text" placeholder="State" className="p-2 border rounded-md text-sm" required value={formData.bookingAddress.state} onChange={e => setFormData({ ...formData, bookingAddress: { ...formData.bookingAddress, state: e.target.value } })} />
            </div>
            <div className="flex space-x-2">
              <input type="text" placeholder="Enter Pincode to search" className="w-full p-3 border rounded-lg font-bold text-indigo-600 focus:ring-2 focus:ring-indigo-500" required value={formData.bookingAddress.pincode} onChange={e => setFormData({ ...formData, bookingAddress: { ...formData.bookingAddress, pincode: e.target.value } })} />
              <button type="button" onClick={searchMaids} className="bg-indigo-600 text-white px-6 rounded-lg hover:bg-indigo-700 shadow-md transition-all flex items-center"><Search className="mr-2" /> Search</button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="font-bold text-gray-700">Select Services</label>
            <div className="grid grid-cols-3 gap-2">
              {services.map(s => (
                <button key={s} type="button" onClick={() => toggleService(s)} className={`p-2 text-xs rounded-lg border transition-all ${formData.servicesRequested.includes(s) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-600'}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <label className="text-xs text-gray-500 ml-1 flex items-center"><Calendar className="w-3 h-3 mr-1" /> Date</label>
              <input type="date" className="w-full p-3 border rounded-lg" required value={formData.scheduledDate} onChange={e => setFormData({ ...formData, scheduledDate: e.target.value })} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-500 ml-1 flex items-center"><Clock className="w-3 h-3 mr-1" /> Time Slot</label>
              <select className="w-full p-3 border rounded-lg" required value={formData.timeSlot} onChange={e => setFormData({ ...formData, timeSlot: e.target.value })}>
                <option value="">Select Slot</option>
                {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg mt-4">Book Now</button>
        </form>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Available Helpers Nearby</h2>
        {searching ? (
          <div className="flex flex-col items-center justify-center py-20 text-indigo-600">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
            <p className="font-medium">Finding the best helpers for you...</p>
          </div>
        ) : maids.length > 0 ? (
          <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            {maids.map(maid => (
              <div key={maid._id} onClick={() => setFormData({ ...formData, assignedMaid: maid._id })} className={`p-5 bg-white rounded-2xl shadow-sm border-2 transition-all cursor-pointer hover:shadow-md ${formData.assignedMaid === maid._id ? 'border-indigo-600 bg-indigo-50 shadow-indigo-100' : 'border-gray-100'}`}>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-2xl shadow-inner">{maid.fullName[0]}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-lg text-gray-800">{maid.fullName}</h4>
                      <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">Available</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{maid.experienceYears} Years Exp • {maid.gender}</p>
                    <div className="flex flex-wrap gap-1">
                      {maid.servicesProvided.map(s => (
                        <span key={s} className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl text-center border-2 border-dashed border-gray-200">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No helpers found yet</h3>
            <p className="text-gray-500">Enter your pincode and search to find professional domestic helpers in your locality.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookService;
