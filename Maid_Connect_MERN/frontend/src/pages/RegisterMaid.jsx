import React, { useState } from 'react';
import axios from 'axios';
import { User, Phone, MapPin, Briefcase, FileCheck, CheckCircle, Globe } from 'lucide-react';

const RegisterMaid = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '', age: '', gender: 'Female', contact: '',
    maritalStatus: '', religion: '', languages: '',
    address: { roomNo: '', buildingName: '', area: '', district: '', city: '', state: '', pincode: '' },
    servicesProvided: [],
    expectedSalary: '', experienceYears: '',
    documents: { aadharNumber: '', profilePhotoUrl: '' }
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const services = ['Cooking', 'Cleaning', 'Washing', 'JAPA', 'Full-Day', 'Nanny'];

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/maids/register', formData);
      setSuccess(true);
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const toggleService = (service) => {
    const updated = formData.servicesProvided.includes(service)
      ? formData.servicesProvided.filter(s => s !== service)
      : [...formData.servicesProvided, service];
    setFormData({ ...formData, servicesProvided: updated });
  };

  if (success) return (
    <div className="max-w-md mx-auto text-center py-20">
      <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
      <h2 className="text-3xl font-bold mb-4">Registration Successful!</h2>
      <p className="text-gray-600 mb-8">Your profile has been submitted for verification. We will contact you soon.</p>
      <button onClick={() => window.location.href = '/'} className="bg-indigo-600 text-white px-8 py-3 rounded-lg">Back to Home</button>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
      <div className="bg-indigo-600 p-6 text-white text-center">
        <h2 className="text-2xl font-bold">Maid Registration Form</h2>
        <div className="flex justify-center mt-4 space-x-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`w-12 h-1 ${step >= i ? 'bg-white' : 'bg-indigo-400'}`} />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-500">
            <h3 className="text-xl font-semibold flex items-center"><User className="mr-2" /> Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="p-3 border rounded-lg" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} />
              <input type="tel" placeholder="Mobile Number" className="p-3 border rounded-lg" required value={formData.contact} onChange={e => setFormData({ ...formData, contact: e.target.value })} />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <input type="number" placeholder="Age" className="p-3 border rounded-lg" required value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} />
              <select className="p-3 border rounded-lg" required value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })}>
                <option value="">Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Others">Others</option>
              </select>
              <select className="p-3 border rounded-lg" required value={formData.maritalStatus} onChange={e => setFormData({ ...formData, maritalStatus: e.target.value })}>
                <option value="">Marital Status</option>
                <option value="Married">Married</option>
                <option value="Unmarried">Unmarried</option>
                <option value="Separated">Separated</option>
                <option value="Widow">Widow</option>
              </select>
              <input type="text" placeholder="Religion" className="p-3 border rounded-lg" required value={formData.religion} onChange={e => setFormData({ ...formData, religion: e.target.value })} />
            </div>

            <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-lg border">
              <Globe className="text-gray-400 w-5 h-5" />
              <input type="text" placeholder="Languages (e.g. Hindi, English, Marathi)" className="bg-transparent w-full focus:outline-none" required value={formData.languages} onChange={e => setFormData({ ...formData, languages: e.target.value })} />
            </div>

            <button type="button" onClick={handleNext} className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 font-bold">Next: Address & Services</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-500">
            <h3 className="text-xl font-semibold flex items-center"><MapPin className="mr-2" /> Home Address</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <input type="text" placeholder="Room No" className="p-3 border rounded-lg" required value={formData.address.roomNo} onChange={e => setFormData({ ...formData, address: { ...formData.address, roomNo: e.target.value } })} />
              <input type="text" placeholder="Building Name" className="p-3 border rounded-lg" required value={formData.address.buildingName} onChange={e => setFormData({ ...formData, address: { ...formData.address, buildingName: e.target.value } })} />
              <input type="text" placeholder="Area" className="p-3 border rounded-lg" required value={formData.address.area} onChange={e => setFormData({ ...formData, address: { ...formData.address, area: e.target.value } })} />
              <input type="text" placeholder="District" className="p-3 border rounded-lg" required value={formData.address.district} onChange={e => setFormData({ ...formData, address: { ...formData.address, district: e.target.value } })} />
              <input type="text" placeholder="City" className="p-3 border rounded-lg" required value={formData.address.city} onChange={e => setFormData({ ...formData, address: { ...formData.address, city: e.target.value } })} />
              <input type="text" placeholder="State" className="p-3 border rounded-lg" required value={formData.address.state} onChange={e => setFormData({ ...formData, address: { ...formData.address, state: e.target.value } })} />
            </div>
            <input type="text" placeholder="Pincode" className="w-full p-3 border rounded-lg" required value={formData.address.pincode} onChange={e => setFormData({ ...formData, address: { ...formData.address, pincode: e.target.value } })} />
            
            <div className="space-y-2">
              <label className="font-bold text-gray-700">Services Provided:</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {services.map(s => (
                  <button key={s} type="button" onClick={() => toggleService(s)} className={`p-2 text-sm rounded-lg border transition-all ${formData.servicesProvided.includes(s) ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:border-indigo-300'}`}>{s}</button>
                ))}
              </div>
            </div>
            <div className="flex space-x-4 pt-4">
              <button type="button" onClick={handleBack} className="w-1/2 border border-gray-300 p-3 rounded-lg font-bold">Back</button>
              <button type="button" onClick={handleNext} className="w-1/2 bg-indigo-600 text-white p-3 rounded-lg font-bold">Next: Professional Info</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-500">
            <h3 className="text-xl font-semibold flex items-center"><Briefcase className="mr-2" /> Professional & Documents</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm text-gray-500 ml-1">Exp (Years)</label>
                <input type="number" className="w-full p-3 border rounded-lg" required value={formData.experienceYears} onChange={e => setFormData({ ...formData, experienceYears: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-sm text-gray-500 ml-1">Expected Salary (₹)</label>
                <input type="number" className="w-full p-3 border rounded-lg" required value={formData.expectedSalary} onChange={e => setFormData({ ...formData, expectedSalary: e.target.value })} />
              </div>
            </div>
            <input type="text" placeholder="Aadhar Number" className="w-full p-3 border rounded-lg" required value={formData.documents.aadharNumber} onChange={e => setFormData({ ...formData, documents: { ...formData.documents, aadharNumber: e.target.value } })} />
            <input type="text" placeholder="Profile Photo URL" className="w-full p-3 border rounded-lg" value={formData.documents.profilePhotoUrl} onChange={e => setFormData({ ...formData, documents: { ...formData.documents, profilePhotoUrl: e.target.value } })} />
            
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-yellow-700">
              Note: Please ensure all details are accurate. We will verify your Aadhar card before listing your profile.
            </div>

            <div className="flex space-x-4 pt-4">
              <button type="button" onClick={handleBack} className="w-1/2 border border-gray-300 p-3 rounded-lg font-bold">Back</button>
              <button type="submit" disabled={loading} className="w-1/2 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:opacity-50 font-bold">
                {loading ? 'Submitting...' : 'Complete Registration'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default RegisterMaid;
