import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaList, FaPlus, FaEnvelope, FaPlusCircle, FaSignOutAlt, FaUser, FaUsers, FaBox, FaClipboardList, FaThList, FaClipboardCheck } from 'react-icons/fa';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import MyListings from './MyListings';
import AddListing from './AddListing';
import MyRequests from './MyRequests';
import AddRequest from './AddRequest';
import ManageUsers from './ManageUsers';
import ManageListings from './ManageListings';
import ManageRequests from './ManageRequests';
import BrowseListings from './BrowseListings';
import BrowseRequests from './BrowseRequests';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('myListings');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      navigate('/login');
      return;
    }

    try {
      setUser(JSON.parse(userData));
    } catch {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#F9E7B2]/30 via-[#FFE5E5] to-[#D34E4E]/10 flex">
      {/* Sidebar */}
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-72 bg-linear-to-b from-[#D34E4E] to-[#E87C7C] text-white p-6 flex flex-col shadow-2xl"
      >
        {/* Logo */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#D34E4E] text-2xl font-bold shadow-lg">N</div>
            <span className="text-2xl font-bold">NeedItNow</span>
          </div>
          <p className="text-white/80 text-sm ml-15">Hostel Sharing Platform</p>
        </div>

        {/* User Profile */}
        <div className="mb-8 pb-6 border-b border-white/20">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-linear-to-br from-white to-[#F9E7B2] rounded-xl flex items-center justify-center shadow-lg">
                <FaUser className="text-[#D34E4E] text-2xl" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-lg">{user?.name}</p>
                <p className="text-sm text-white/80">{user?.hostel} - Room {user?.roomNumber}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <button
            onClick={() => setActiveTab('allListings')}
            style={activeTab === 'allListings' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
              activeTab === 'allListings' 
                ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                : 'hover:bg-white/20 hover:translate-x-1'
            }`}
          >
            <FaThList className="text-lg" />
            <span>All Listings</span>
          </button>
          <button
            onClick={() => setActiveTab('allRequests')}
            style={activeTab === 'allRequests' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
              activeTab === 'allRequests' 
                ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                : 'hover:bg-white/20 hover:translate-x-1'
            }`}
          >
            <FaClipboardCheck className="text-lg" />
            <span>All Requests</span>
          </button>
          <button
            onClick={() => setActiveTab('myListings')}
            style={activeTab === 'myListings' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
              activeTab === 'myListings' 
                ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                : 'hover:bg-white/20 hover:translate-x-1'
            }`}
          >
            <FaList className="text-lg" />
            <span>My Listings</span>
          </button>
          <button
            onClick={() => setActiveTab('addListing')}
            style={activeTab === 'addListing' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
              activeTab === 'addListing' 
                ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                : 'hover:bg-white/20 hover:translate-x-1'
            }`}
          >
            <FaPlus className="text-lg" />
            <span>Add Listing</span>
          </button>
          <button
            onClick={() => setActiveTab('myRequests')}
            style={activeTab === 'myRequests' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
              activeTab === 'myRequests' 
                ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                : 'hover:bg-white/20 hover:translate-x-1'
            }`}
          >
            <FaEnvelope className="text-lg" />
            <span>My Requests</span>
          </button>
          <button
            onClick={() => setActiveTab('addRequest')}
            style={activeTab === 'addRequest' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
            className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
              activeTab === 'addRequest' 
                ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                : 'hover:bg-white/20 hover:translate-x-1'
            }`}
          >
            <FaPlusCircle className="text-lg" />
            <span>Add Request</span>
          </button>

          {/* Admin Section */}
          {user?.role === 'admin' && (
            <>
              <div className="pt-4 pb-2 px-2">
                <p className="text-[#F9E7B2] text-xs font-bold uppercase tracking-wider">Admin Panel</p>
              </div>
              <button
                onClick={() => setActiveTab('manageUsers')}
                style={activeTab === 'manageUsers' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
                className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'manageUsers' 
                    ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                    : 'hover:bg-white/20 hover:translate-x-1'
                }`}
              >
                <FaUsers className="text-lg" />
                <span>Manage Users</span>
              </button>
              <button
                onClick={() => setActiveTab('manageListings')}
                style={activeTab === 'manageListings' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
                className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'manageListings' 
                    ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                    : 'hover:bg-white/20 hover:translate-x-1'
                }`}
              >
                <FaBox className="text-lg" />
                <span>Manage Listings</span>
              </button>
              <button
                onClick={() => setActiveTab('manageRequests')}
                style={activeTab === 'manageRequests' ? {} : { backgroundColor: '#E87C7C', color: 'white' }}
                className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all font-semibold ${
                  activeTab === 'manageRequests' 
                    ? 'bg-white text-[#D34E4E] shadow-xl scale-105' 
                    : 'hover:bg-white/20 hover:translate-x-1'
                }`}
              >
                <FaClipboardList className="text-lg" />
                <span>Manage Requests</span>
              </button>
            </>
          )}
        </nav>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{ backgroundColor: '#C85A5A', color: 'white' }}
          className="flex items-center justify-center gap-3 px-5 py-4 rounded-xl hover:bg-red-600 transition-all mt-4 font-semibold hover:shadow-lg"
        >
          <FaSignOutAlt className="text-lg" />
          <span>Logout</span>
        </button>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="bg-linear-to-r from-white via-[#F9E7B2]/10 to-white shadow-lg border-b border-[#D34E4E]/10 px-6 py-5">
          <h1 className="text-sm font-bold bg-linear-to-r from-[#4338ca] to-[#D34E4E] bg-clip-text text-transparent leading-relaxed">
            {activeTab === 'allListings' && '🛒 All Listings'}
            {activeTab === 'allRequests' && '🔍 All Requests'}
            {activeTab === 'myListings' && '📦 My Listings'}
            {activeTab === 'addListing' && '➕ Create New Listing'}
            {activeTab === 'myRequests' && '📬 My Requests'}
            {activeTab === 'addRequest' && '✨ Create New Request'}
            {activeTab === 'manageUsers' && '👥 Manage Users'}
            {activeTab === 'manageListings' && '📦 Manage All Listings'}
            {activeTab === 'manageRequests' && '📋 Manage All Requests'}
          </h1>
          <p className="text-gray-600 mt-2 text-xs">
            {activeTab === 'allListings' && 'Browse and respond to all community listings'}
            {activeTab === 'allRequests' && 'See what others are looking for and help them out'}
            {activeTab === 'myListings' && 'Manage all your shared items'}
            {activeTab === 'addListing' && 'Share an item with your community'}
            {activeTab === 'myRequests' && 'Track your item requests'}
            {activeTab === 'addRequest' && 'Request an item you need'}
            {activeTab === 'manageUsers' && 'View and manage all platform users'}
            {activeTab === 'manageListings' && 'Oversee all product listings'}
            {activeTab === 'manageRequests' && 'Monitor all user requests'}
          </p>
        </div>
        <div className="p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'allListings' && <BrowseListings key="browse" />}
            {activeTab === 'allRequests' && <BrowseRequests key="browseRequests" />}
            {activeTab === 'myListings' && <MyListings key="myListings" />}
            {activeTab === 'addListing' && <AddListing key="addListing" onSuccess={() => setActiveTab('myListings')} />}
            {activeTab === 'myRequests' && <MyRequests key="myRequests" />}
            {activeTab === 'addRequest' && <AddRequest key="addRequest" onSuccess={() => setActiveTab('myRequests')} />}
            {activeTab === 'manageUsers' && <ManageUsers />}
            {activeTab === 'manageListings' && <ManageListings />}
            {activeTab === 'manageRequests' && <ManageRequests />}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
