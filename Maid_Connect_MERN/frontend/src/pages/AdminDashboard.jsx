import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, ClipboardList, CheckCircle, XCircle, ShieldCheck } from 'lucide-react';

const AdminDashboard = () => {
  const [maids, setMaids] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [maidsRes, bookingsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/maids'),
        axios.get('http://localhost:5000/api/bookings')
      ]);
      setMaids(maidsRes.data);
      setBookings(bookingsRes.data);
    } catch (error) {
      console.error('Error fetching admin data', error);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <div className="flex bg-white p-1 rounded-lg shadow-md border">
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${activeTab === 'bookings' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <ClipboardList className="inline-block mr-2 w-5 h-5" /> Bookings
          </button>
          <button 
            onClick={() => setActiveTab('maids')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${activeTab === 'maids' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Users className="inline-block mr-2 w-5 h-5" /> Registered Maids
          </button>
        </div>
      </div>

      {activeTab === 'bookings' ? (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4 font-bold text-gray-700">Customer</th>
                <th className="p-4 font-bold text-gray-700">Service</th>
                <th className="p-4 font-bold text-gray-700">Schedule</th>
                <th className="p-4 font-bold text-gray-700">Assigned Maid</th>
                <th className="p-4 font-bold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(booking => (
                <tr key={booking._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-bold">{booking.customerName}</div>
                    <div className="text-sm text-gray-500">{booking.customerContact}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {booking.servicesRequested.map(s => (
                        <span key={s} className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded">{s}</span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <div>{new Date(booking.scheduledDate).toLocaleDateString()}</div>
                    <div className="text-sm text-gray-500">{booking.timeSlot}</div>
                  </td>
                  <td className="p-4">
                    {booking.assignedMaid ? (
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 mr-2 text-xs font-bold">
                          {booking.assignedMaid.fullName[0]}
                        </div>
                        <span className="text-sm">{booking.assignedMaid.fullName}</span>
                      </div>
                    ) : <span className="text-gray-400 italic">Not assigned</span>}
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      booking.bookingStatus === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {booking.bookingStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {maids.map(maid => (
            <div key={maid._id} className="bg-white p-6 rounded-2xl shadow-md border hover:border-indigo-300 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-xl">
                    {maid.fullName[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{maid.fullName}</h3>
                    <p className="text-sm text-gray-500">{maid.gender}, {maid.age}y</p>
                  </div>
                </div>
                {maid.documents.isVerified && <ShieldCheck className="text-blue-500 w-6 h-6" />}
              </div>
              
              <div className="space-y-2 mb-6 text-sm">
                <p className="flex justify-between">
                  <span className="text-gray-500">Contact:</span>
                  <span className="font-medium">{maid.contact}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Experience:</span>
                  <span className="font-medium">{maid.experienceYears} Years</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Pincode:</span>
                  <span className="font-medium">{maid.address.pincode}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                {maid.servicesProvided.map(s => (
                  <span key={s} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
