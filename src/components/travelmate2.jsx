import React, { useState, useEffect, createContext, useContext } from 'react';
import { User, MapPin, Calendar, DollarSign, Users, Camera, Search, Plus, Edit3, Trash2, Share2, Download, Settings, Bell, Globe, Plane, Star, TrendingUp, Eye, Heart, Map, Navigation, Compass, Sunset } from 'lucide-react';

// Context for managing app state
const TravelMateContext = createContext();

// Mock Firebase Auth simulation
const mockAuth = {
  currentUser: null,
  signInWithGoogle: () => Promise.resolve({ user: { uid: '123', email: 'user@example.com', displayName: 'John Doe', photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' } }),
  signInWithEmailAndPassword: (email, password) => Promise.resolve({ user: { uid: '123', email, displayName: email.split('@')[0], photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' } }),
  createUserWithEmailAndPassword: (email, password) => Promise.resolve({ user: { uid: '123', email, displayName: email.split('@')[0], photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' } }),
  signOut: () => Promise.resolve()
};

// Mock Firestore simulation
const mockFirestore = {
  trips: [],
  users: [],
  expenses: [],
  initialized: false,
  
  init() {
    if (!this.initialized) {
      this.trips = [];
      this.users = [];
      this.expenses = [];
      this.initialized = true;
    }
  },
  
  addTrip: (trip) => {
    const newTrip = { 
      ...trip, 
      id: `trip_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`, 
      createdAt: new Date(),
      imageUrl: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000) + 1500000000000}?w=400&h=300&fit=crop`
    };
    mockFirestore.trips.push(newTrip);
    return Promise.resolve(newTrip);
  },
  updateTrip: (id, updates) => {
    const index = mockFirestore.trips.findIndex(t => t.id === id);
    if (index !== -1) {
      mockFirestore.trips[index] = { ...mockFirestore.trips[index], ...updates };
    }
    return Promise.resolve();
  },
  deleteTrip: (id) => {
    mockFirestore.trips = mockFirestore.trips.filter(t => t.id !== id);
    return Promise.resolve();
  },
  getTrips: () => {
    mockFirestore.init();
    return Promise.resolve([...mockFirestore.trips]);
  },
  addExpense: (expense) => {
    const newExpense = { 
      ...expense, 
      id: `expense_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` 
    };
    mockFirestore.expenses.push(newExpense);
    return Promise.resolve(newExpense);
  }
};

// Animated Background Component
const AnimatedBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -inset-10 opacity-50">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
      <div className="absolute top-3/4 right-1/4 w-72 h-72 bg-gradient-to-r from-pink-400 to-red-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-gradient-to-r from-green-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
    </div>
  </div>
);

// Enhanced Authentication Component
const AuthModal = ({ isOpen, onClose, mode, setMode }) => {
  const { login } = useContext(TravelMateContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (mode === 'login') {
        const result = await mockAuth.signInWithEmailAndPassword(email, password);
        login(result.user);
      } else {
        const result = await mockAuth.createUserWithEmailAndPassword(email, password);
        login(result.user);
      }
      onClose();
    } catch (error) {
      console.error('Auth error:', error);
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await mockAuth.signInWithGoogle();
      login(result.user);
      onClose();
    } catch (error) {
      console.error('Google auth error:', error);
    }
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white text-center">
          <div className="mb-4">
            <Globe className="w-12 h-12 mx-auto mb-2" />
          </div>
          <h2 className="text-2xl font-bold">
            {mode === 'login' ? 'Welcome Back!' : 'Join TravelMate'}
          </h2>
          <p className="text-blue-100 mt-2">
            {mode === 'login' ? 'Continue your journey' : 'Start your adventure'}
          </p>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
                <User className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
                <Settings className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 font-semibold transform transition-all hover:scale-105 shadow-lg"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Loading...
                </div>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-200"></div>
            <span className="px-4 text-gray-500 text-sm">or</span>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white border-2 border-gray-200 text-gray-700 p-4 rounded-xl hover:bg-gray-50 disabled:opacity-50 font-semibold transition-all flex items-center justify-center shadow-md hover:shadow-lg"
          >
            <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" className="w-5 h-5 mr-3" />
            Continue with Google
          </button>

          <div className="mt-6 text-center">
            <button
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-200 text-2xl transition-colors"
        >
          ×
        </button>
      </div>
    </div>
  );
};

// Enhanced Trip Card Component
const TripCard = ({ trip, onEdit, onDelete, onView }) => {
  const totalExpenses = trip.expenses?.reduce((sum, exp) => sum + exp.amount, 0) || 0;
  const progress = (totalExpenses / trip.budget) * 100;
  
  return (
    <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 border border-gray-100">
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <div className="absolute top-4 right-4 flex space-x-2">
            <button 
              onClick={() => onEdit(trip)} 
              className="bg-white bg-opacity-90 backdrop-blur-sm p-2 rounded-full hover:bg-opacity-100 transition-all transform hover:scale-110 shadow-lg"
            >
              <Edit3 size={16} className="text-gray-700" />
            </button>
            <button 
              onClick={() => onDelete(trip.id)} 
              className="bg-white bg-opacity-90 backdrop-blur-sm p-2 rounded-full hover:bg-opacity-100 transition-all transform hover:scale-110 shadow-lg"
            >
              <Trash2 size={16} className="text-red-500" />
            </button>
          </div>
          <div className="absolute bottom-4 left-4">
            <span className="bg-white bg-opacity-90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800 shadow-lg">
              {trip.destination}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">{trip.title}</h3>
          
          <div className="space-y-3 mb-4">
            <div className="flex items-center text-gray-600">
              <Calendar size={16} className="mr-3 text-blue-500" />
              <span className="text-sm">{trip.startDate} - {trip.endDate}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users size={16} className="mr-3 text-green-500" />
              <span className="text-sm">{trip.collaborators?.length || 0} collaborators</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Budget Progress</span>
              <span className="text-sm font-bold text-gray-800">{progress.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  progress > 100 ? 'bg-gradient-to-r from-red-400 to-red-600' : 
                  progress > 75 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 
                  'bg-gradient-to-r from-green-400 to-blue-500'
                }`}
                style={{ width: `${Math.min(progress, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-green-600 font-medium">${totalExpenses} spent</span>
              <span className="text-blue-600 font-medium">${trip.budget} budget</span>
            </div>
          </div>
          
          <button
            onClick={() => onView(trip)}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
          >
            <Eye size={18} className="mr-2" />
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

// Enhanced Trip Form Component
const TripForm = ({ trip, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: trip?.title || '',
    destination: trip?.destination || '',
    startDate: trip?.startDate || '',
    endDate: trip?.endDate || '',
    budget: trip?.budget || '',
    description: trip?.description || '',
    activities: trip?.activities || [''],
    tripType: trip?.tripType || 'leisure',
    privacy: trip?.privacy || 'private'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...trip, ...formData, budget: parseFloat(formData.budget) });
  };

  const addActivity = () => {
    setFormData(prev => ({
      ...prev,
      activities: [...prev.activities, '']
    }));
  };

  const updateActivity = (index, value) => {
    setFormData(prev => ({
      ...prev,
      activities: prev.activities.map((activity, i) => i === index ? value : activity)
    }));
  };

  const removeActivity = (index) => {
    setFormData(prev => ({
      ...prev,
      activities: prev.activities.filter((_, i) => i !== index)
    }));
  };

  const tripTypes = [
    { value: 'leisure', label: 'Leisure', icon: '🏖️' },
    { value: 'business', label: 'Business', icon: '💼' },
    { value: 'adventure', label: 'Adventure', icon: '🏔️' },
    { value: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
    { value: 'solo', label: 'Solo', icon: '🚶' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 overflow-y-auto p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <h2 className="text-3xl font-bold flex items-center">
            <Plane className="mr-3" />
            {trip ? 'Edit Trip' : 'Plan New Adventure'}
          </h2>
          <p className="text-blue-100 mt-2">Create your perfect travel itinerary</p>
        </div>
        
        <div className="p-6 max-h-[calc(95vh-120px)] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Trip Title</label>
                <input
                  type="text"
                  placeholder="My Amazing Adventure"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Destination</label>
                <input
                  type="text"
                  placeholder="Paris, France"
                  value={formData.destination}
                  onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Budget ($)</label>
                <input
                  type="number"
                  placeholder="2000"
                  value={formData.budget}
                  onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Trip Type</label>
                <select
                  value={formData.tripType}
                  onChange={(e) => setFormData(prev => ({ ...prev, tripType: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                >
                  {tripTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.icon} {type.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Privacy</label>
                <select
                  value={formData.privacy}
                  onChange={(e) => setFormData(prev => ({ ...prev, privacy: e.target.value }))}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                >
                  <option value="private">🔒 Private</option>
                  <option value="public">🌍 Public</option>
                  <option value="friends">👥 Friends Only</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Description</label>
              <textarea
                placeholder="Describe your amazing trip..."
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                rows={4}
              />
            </div>
            
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700">Activities & Itinerary</label>
              <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                {formData.activities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      placeholder={`Activity ${index + 1} (e.g., Visit Eiffel Tower)`}
                      value={activity}
                      onChange={(e) => updateActivity(index, e.target.value)}
                      className="flex-1 p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => removeActivity(index)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-all transform hover:scale-105"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addActivity}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white p-3 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all flex items-center justify-center font-medium"
                >
                  <Plus size={18} className="mr-2" />
                  Add Activity
                </button>
              </div>
            </div>
            
            <div className="flex space-x-4 pt-6">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 font-semibold transition-all transform hover:scale-105 shadow-lg"
              >
                {trip ? 'Update Trip' : 'Create Trip'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-4 rounded-xl font-semibold transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Enhanced Trip Details Component
const TripDetails = ({ trip, onClose, onAddExpense }) => {
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [expense, setExpense] = useState({ description: '', amount: '', date: '', category: 'food' });
  const [activeTab, setActiveTab] = useState('overview');
  
  const totalExpenses = trip.expenses?.reduce((sum, exp) => sum + exp.amount, 0) || 0;
  const remaining = trip.budget - totalExpenses;
  const progress = (totalExpenses / trip.budget) * 100;

  const handleAddExpense = (e) => {
    e.preventDefault();
    onAddExpense(trip.id, { ...expense, amount: parseFloat(expense.amount) });
    setExpense({ description: '', amount: '', date: '', category: 'food' });
    setShowExpenseForm(false);
  };

  const categories = [
    { value: 'food', label: 'Food & Dining', icon: '🍽️', color: 'orange' },
    { value: 'transport', label: 'Transport', icon: '🚗', color: 'blue' },
    { value: 'accommodation', label: 'Accommodation', icon: '🏨', color: 'purple' },
    { value: 'activities', label: 'Activities', icon: '🎭', color: 'green' },
    { value: 'shopping', label: 'Shopping', icon: '🛍️', color: 'pink' },
    { value: 'other', label: 'Other', icon: '💰', color: 'gray' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'expenses', label: 'Expenses', icon: DollarSign },
    { id: 'activities', label: 'Activities', icon: Star },
    { id: 'photos', label: 'Photos', icon: Camera }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 overflow-y-auto p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[95vh] overflow-hidden">
        <div className="relative h-48 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm p-2 rounded-full hover:bg-opacity-100 transition-all text-2xl"
          >
            ×
          </button>
          <div className="absolute bottom-6 left-6 text-white">
            <h2 className="text-4xl font-bold mb-2">{trip.title}</h2>
            <div className="flex items-center space-x-4 text-lg">
              <span className="flex items-center">
                <MapPin size={20} className="mr-2" />
                {trip.destination}
              </span>
              <span className="flex items-center">
                <Calendar size={20} className="mr-2" />
                {trip.startDate} - {trip.endDate}
              </span>
            </div>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="bg-white border-b">
          <div className="flex space-x-8 px-6">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="p-6 max-h-[calc(95vh-300px)] overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Trip Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-center mb-2">
                        <Globe className="text-blue-500 mr-2" size={18} />
                        <span className="font-semibold text-gray-700">Type</span>
                      </div>
                      <p className="text-gray-600 capitalize">{trip.tripType || 'Leisure'}</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-center mb-2">
                        <Users className="text-green-500 mr-2" size={18} />
                        <span className="font-semibold text-gray-700">Collaborators</span>
                      </div>
                      <p className="text-gray-600">{trip.collaborators?.length || 0} people</p>
                    </div>
                  </div>
                  {trip.description && (
                    <div className="mt-4">
                      <h4 className="font-semibold text-gray-700 mb-2">Description</h4>
                      <p className="text-gray-600 leading-relaxed">{trip.description}</p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Budget Overview</h3>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600 mb-2">${trip.budget}</div>
                      <p className="text-gray-600">Total Budget</p>
                    </div>
                    
                    <div className="relative">
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div 
                          className={`h-4 rounded-full transition-all duration-500 ${
                            progress > 100 ? 'bg-gradient-to-r from-red-400 to-red-600' : 
                            progress > 75 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 
                            'bg-gradient-to-r from-green-400 to-blue-500'
                          }`}
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                      <div className="text-center mt-2">
                        <span className={`text-lg font-semibold ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${Math.abs(remaining)} {remaining >= 0 ? 'remaining' : 'over budget'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-red-600 font-medium">${totalExpenses} spent</span>
                      <span className="text-blue-600 font-medium">{progress.toFixed(1)}% used</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all flex items-center justify-center">
                      <Share2 size={18} className="mr-2" />
                      Share Trip
                    </button>
                    <button className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white p-3 rounded-xl hover:from-green-600 hover:to-blue-600 transition-all flex items-center justify-center">
                      <Download size={18} className="mr-2" />
                      Export PDF
                    </button>
                    <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center">
                      <Map size={18} className="mr-2" />
                      View on Map
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'expenses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-800">Expense Tracker</h3>
                <button
                  onClick={() => setShowExpenseForm(!showExpenseForm)}
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-blue-600 transition-all flex items-center shadow-lg transform hover:scale-105"
                >
                  <Plus size={18} className="mr-2" />
                  Add Expense
                </button>
              </div>
              
              {showExpenseForm && (
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
                  <h4 className="text-lg font-semibold mb-4 text-gray-800">New Expense</h4>
                  <form onSubmit={handleAddExpense} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="What did you spend on?"
                        value={expense.description}
                        onChange={(e) => setExpense(prev => ({ ...prev, description: e.target.value }))}
                        className="p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        required
                      />
                      <input
                        type="number"
                        placeholder="Amount ($)"
                        value={expense.amount}
                        onChange={(e) => setExpense(prev => ({ ...prev, amount: e.target.value }))}
                        className="p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="date"
                        value={expense.date}
                        onChange={(e) => setExpense(prev => ({ ...prev, date: e.target.value }))}
                        className="p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        required
                      />
                      <select
                        value={expense.category}
                        onChange={(e) => setExpense(prev => ({ ...prev, category: e.target.value }))}
                        className="p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                      >
                        {categories.map(cat => (
                          <option key={cat.value} value={cat.value}>
                            {cat.icon} {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex space-x-3">
                      <button 
                        type="submit" 
                        className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-blue-600 transition-all font-medium"
                      >
                        Add Expense
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setShowExpenseForm(false)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-3 rounded-xl transition-all font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800">Recent Expenses</h4>
                  {trip.expenses?.length > 0 ? (
                    trip.expenses.slice(-5).reverse().map((exp, index) => {
                      const category = categories.find(c => c.value === exp.category);
                      return (
                        <div key={index} className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start space-x-3">
                              <div className="text-2xl">{category?.icon || '💰'}</div>
                              <div>
                                <h5 className="font-semibold text-gray-800">{exp.description}</h5>
                                <p className="text-sm text-gray-600">{exp.date} • {category?.label || 'Other'}</p>
                              </div>
                            </div>
                            <span className="text-lg font-bold text-red-600">${exp.amount}</span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <DollarSign className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                      <p className="text-lg">No expenses recorded yet</p>
                      <p className="text-sm">Start tracking your spending!</p>
                    </div>
                  )}
                </div>
                
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6">
                  <h4 className="text-lg font-semibold mb-4 text-gray-800">Expense Categories</h4>
                  <div className="space-y-3">
                    {categories.map(category => {
                      const categoryExpenses = trip.expenses?.filter(e => e.category === category.value) || [];
                      const categoryTotal = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
                      const categoryPercentage = totalExpenses > 0 ? (categoryTotal / totalExpenses) * 100 : 0;
                      
                      return (
                        <div key={category.value} className="bg-white rounded-lg p-3">
                          <div className="flex justify-between items-center mb-2">
                            <span className="flex items-center text-sm font-medium text-gray-700">
                              <span className="mr-2">{category.icon}</span>
                              {category.label}
                            </span>
                            <span className="text-sm font-bold text-gray-800">${categoryTotal}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full bg-gradient-to-r from-${category.color}-400 to-${category.color}-600 transition-all duration-300`}
                              style={{ width: `${categoryPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800">Trip Activities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trip.activities?.filter(activity => activity.trim()).map((activity, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border-2 border-blue-200 hover:shadow-lg transition-all">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{activity}</p>
                        <p className="text-sm text-gray-600">Day {index + 1} activity</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-blue-500 hover:text-blue-700 transition-colors">
                          <Edit3 size={16} />
                        </button>
                        <button className="text-green-500 hover:text-green-700 transition-colors">
                          <Star size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )) || (
                  <div className="col-span-2 text-center py-12 text-gray-500">
                    <Star className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg">No activities planned yet</p>
                    <p className="text-sm">Add some activities to your itinerary!</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'photos' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-800">Trip Photos</h3>
                <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all flex items-center shadow-lg transform hover:scale-105">
                  <Camera size={18} className="mr-2" />
                  Upload Photos
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center hover:shadow-lg transition-all cursor-pointer group">
                    <Camera className="w-8 h-8 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                ))}
              </div>
              
              <div className="text-center py-8 text-gray-500">
                <Camera className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg">No photos uploaded yet</p>
                <p className="text-sm">Share your amazing travel memories!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main App Component
const TravelMate2 = () => {
  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showTripForm, setShowTripForm] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Load trips on component mount
  useEffect(() => {
    let isMounted = true;
    
    const loadTrips = async () => {
      try {
        const tripsData = await mockFirestore.getTrips();
        if (isMounted) {
          setTrips(tripsData);
        }
      } catch (error) {
        console.error('Error loading trips:', error);
      }
      if (isMounted) {
        setLoading(false);
      }
    };
    
    loadTrips();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const login = (userData) => {
    setUser(userData);
    setShowAuthModal(false);
  };

  const logout = async () => {
    await mockAuth.signOut();
    setUser(null);
  };

  const handleSaveTrip = async (tripData) => {
    try {
      if (editingTrip) {
        await mockFirestore.updateTrip(editingTrip.id, tripData);
        setTrips(prev => prev.map(t => t.id === editingTrip.id ? { ...t, ...tripData } : t));
      } else {
        const newTrip = await mockFirestore.addTrip({ ...tripData, userId: user.uid, expenses: [] });
        setTrips(prev => [...prev, newTrip]);
      }
      setShowTripForm(false);
      setEditingTrip(null);
    } catch (error) {
      console.error('Error saving trip:', error);
    }
  };

  const handleDeleteTrip = async (tripId) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        await mockFirestore.deleteTrip(tripId);
        setTrips(prev => prev.filter(t => t.id !== tripId));
      } catch (error) {
        console.error('Error deleting trip:', error);
      }
    }
  };

  const handleAddExpense = async (tripId, expenseData) => {
    try {
      const newExpense = await mockFirestore.addExpense({ ...expenseData, tripId });
      setTrips(prev => prev.map(trip => 
        trip.id === tripId 
          ? { ...trip, expenses: [...(trip.expenses || []), newExpense] }
          : trip
      ));
      if (selectedTrip && selectedTrip.id === tripId) {
        setSelectedTrip(prev => ({
          ...prev,
          expenses: [...(prev.expenses || []), newExpense]
        }));
      }
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  const filteredTrips = trips.filter(trip =>
    trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center relative">
        <AnimatedBackground />
        <div className="text-center relative z-10">
          <div className="relative mb-8">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-300 border-t-blue-600 mx-auto"></div>
            <Globe className="absolute inset-0 m-auto w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading TravelMate</h2>
          <p className="text-gray-600">Preparing your travel companion...</p>
        </div>
      </div>
    );
  }

  return (
    <TravelMateContext.Provider value={{ user, login, logout, trips, setTrips }}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative">
        <AnimatedBackground />
        
        {/* Enhanced Header */}
        <header className="relative z-10 bg-white bg-opacity-90 backdrop-blur-lg shadow-lg border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl mr-4">
                  <Plane className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    TravelMate
                  </h1>
                  <p className="text-sm text-gray-600">Smart Travel Planning</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                {user ? (
                  <>
                    <div className="flex items-center space-x-3">
                      <img 
                        src={user.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'} 
                        alt="Profile" 
                        className="w-10 h-10 rounded-full border-2 border-blue-300"
                      />
                      <div className="hidden md:block">
                        <p className="font-semibold text-gray-800">{user.displayName || user.email}</p>
                        <p className="text-xs text-gray-600">Welcome back!</p>
                      </div>
                    </div>
                    <button className="relative p-2 text-gray-600 hover:text-gray-800 transition-colors">
                      <Bell size={20} />
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
                    </button>
                    <button
                      onClick={logout}
                      className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-2 rounded-xl hover:from-red-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg font-semibold"
                  >
                    Get Started
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!user ? (
            // Enhanced Landing Page
            <div className="text-center">
              <div className="mb-16">
                <h2 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                  Plan Your Dream Journey
                </h2>
                <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
                  Experience the future of travel planning with our intelligent platform. Create stunning itineraries, 
                  track expenses like a pro, collaborate with friends, and turn your travel dreams into unforgettable realities.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-2xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-2xl"
                  >
                    Start Planning Today
                  </button>
                  <button className="bg-white bg-opacity-80 backdrop-blur-sm border-2 border-gray-200 text-gray-700 px-12 py-4 rounded-2xl text-lg font-semibold hover:bg-opacity-100 transition-all shadow-lg">
                    Watch Demo
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {[
                  {
                    icon: Calendar,
                    title: "Smart Planning",
                    description: "AI-powered itinerary creation with personalized recommendations and optimal scheduling",
                    gradient: "from-blue-500 to-cyan-500"
                  },
                  {
                    icon: DollarSign,
                    title: "Budget Mastery",
                    description: "Advanced expense tracking with real-time insights and smart spending alerts",
                    gradient: "from-green-500 to-emerald-500"
                  },
                  {
                    icon: Users,
                    title: "Seamless Collaboration",
                    description: "Real-time trip sharing with friends, group decision making, and synchronized planning",
                    gradient: "from-purple-500 to-pink-500"
                  }
                ].map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="group">
                      <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                        <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-6 shadow-lg`}>
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Stats Section */}
              <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-8 shadow-xl mb-16 border border-gray-100">
                <h3 className="text-3xl font-bold mb-8 text-gray-800">Trusted by Travelers Worldwide</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { number: "50K+", label: "Happy Travelers" },
                    { number: "200+", label: "Countries Covered" },
                    { number: "1M+", label: "Trips Planned" },
                    { number: "98%", label: "Satisfaction Rate" }
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        {stat.number}
                      </div>
                      <div className="text-gray-600 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // Enhanced Dashboard
            <div>
              {/* Dashboard Header */}
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 space-y-4 lg:space-y-0">
                <div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                    Welcome back, {user.displayName?.split(' ')[0] || 'Explorer'}! 🌟
                  </h2>
                  <p className="text-xl text-gray-600">Ready for your next adventure?</p>
                </div>
                <button
                  onClick={() => {
                    setEditingTrip(null);
                    setShowTripForm(true);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-2xl flex items-center font-semibold text-lg"
                >
                  <Plus size={24} className="mr-3" />
                  Plan New Trip
                </button>
              </div>

              {/* Search Bar */}
              <div className="mb-12">
                <div className="relative max-w-2xl mx-auto">
                  <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search your adventures by destination or title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-16 pr-6 py-5 bg-white bg-opacity-80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all text-lg shadow-lg"
                  />
                </div>
              </div>

              {/* Trips Grid */}
              {filteredTrips.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
                  {filteredTrips.map((trip) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      onEdit={(trip) => {
                        setEditingTrip(trip);
                        setShowTripForm(true);
                      }}
                      onDelete={handleDeleteTrip}
                      onView={setSelectedTrip}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="mb-8">
                    <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
                      <Compass className="h-16 w-16 text-blue-500" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">
                    {searchTerm ? 'No trips found' : 'Your Adventure Awaits!'}
                  </h3>
                  <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
                    {searchTerm 
                      ? 'Try adjusting your search terms to find what you\'re looking for' 
                      : 'Start planning your first incredible journey and create memories that will last a lifetime'
                    }
                  </p>
                  {!searchTerm && (
                    <button
                      onClick={() => {
                        setEditingTrip(null);
                        setShowTripForm(true);
                      }}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-2xl font-semibold text-lg"
                    >
                      Create Your First Trip
                    </button>
                  )}
                </div>
              )}

              {/* Enhanced Quick Stats */}
              {trips.length > 0 && (
                <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-100">
                  <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                    Your Travel Statistics
                  </h3>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                      {
                        value: trips.length,
                        label: "Total Trips",
                        icon: Plane,
                        gradient: "from-blue-500 to-cyan-500"
                      },
                      {
                        value: `${trips.reduce((sum, trip) => sum + (trip.budget || 0), 0)}`,
                        label: "Total Budget",
                        icon: DollarSign,
                        gradient: "from-green-500 to-emerald-500"
                      },
                      {
                        value: `${trips.reduce((sum, trip) => sum + (trip.expenses?.reduce((expSum, exp) => expSum + exp.amount, 0) || 0), 0)}`,
                        label: "Total Spent",
                        icon: TrendingUp,
                        gradient: "from-red-500 to-pink-500"
                      },
                      {
                        value: new Set(trips.map(trip => trip.destination)).size,
                        label: "Destinations",
                        icon: Globe,
                        gradient: "from-purple-500 to-indigo-500"
                      }
                    ].map((stat, index) => {
                      const Icon = stat.icon;
                      return (
                        <div key={index} className="text-center group">
                          <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.gradient} mb-4 shadow-lg group-hover:shadow-xl transition-all transform group-hover:scale-110`}>
                            <Icon className="h-8 w-8 text-white" />
                          </div>
                          <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                          <div className="text-gray-600 font-medium">{stat.label}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* Enhanced Footer */}
        <footer className="relative z-10 bg-white bg-opacity-90 backdrop-blur-lg border-t border-gray-200 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="md:col-span-1">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl mr-3">
                    <Plane className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    TravelMate
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Your intelligent travel companion for planning unforgettable adventures and managing every detail of your journey.
                </p>
                <div className="flex space-x-4">
                  {[
                    { icon: '🐦', label: 'Twitter' },
                    { icon: '📘', label: 'Facebook' },
                    { icon: '📷', label: 'Instagram' },
                    { icon: '💼', label: 'LinkedIn' }
                  ].map((social, index) => (
                    <button key={index} className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors">
                      <span className="text-lg">{social.icon}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {[
                {
                  title: "Features",
                  items: ["Smart Planning", "Budget Tracking", "Group Collaboration", "Photo Gallery", "Offline Access", "Export Tools"]
                },
                {
                  title: "Resources",
                  items: ["Help Center", "Travel Guide", "API Documentation", "Blog", "Webinars", "Community"]
                },
                {
                  title: "Company",
                  items: ["About Us", "Careers", "Press Kit", "Privacy Policy", "Terms of Service", "Contact"]
                }
              ].map((column, index) => (
                <div key={index}>
                  <h4 className="font-bold text-gray-800 mb-6 text-lg">{column.title}</h4>
                  <ul className="space-y-3">
                    {column.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <button className="text-gray-600 hover:text-blue-600 transition-colors">
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-600 mb-4 md:mb-0">
                &copy; 2024 TravelMate. All rights reserved. Made with ❤️ for travelers worldwide.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <span>🌍 Available in 50+ countries</span>
                <span>🔒 SSL Secured</span>
                <span>⚡ 99.9% Uptime</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          mode={authMode}
          setMode={setAuthMode}
        />

        {showTripForm && (
          <TripForm
            trip={editingTrip}
            onSave={handleSaveTrip}
            onCancel={() => {
              setShowTripForm(false);
              setEditingTrip(null);
            }}
          />
        )}

        {selectedTrip && (
          <TripDetails
            trip={selectedTrip}
            onClose={() => setSelectedTrip(null)}
            onAddExpense={handleAddExpense}
          />
        )}
      </div>
    </TravelMateContext.Provider>
  );
};

export default TravelMate2;