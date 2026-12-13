import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000';

function App() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [notification, setNotification] = useState(null);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/events`);
      setEvents(response.data);
      setFilteredEvents(response.data);
    } catch (error) {
      console.error("Error fetching events", error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Filter Logic
  useEffect(() => {
    const results = events.filter(event => 
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      event.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEvents(results);
  }, [searchTerm, events]);

  // Booking Logic
  const handleBook = async () => {
    try {
      await axios.post(`${API_URL}/api/events/${selectedEvent.id}/book`, { tickets: parseInt(ticketCount) });
      setNotification({ type: 'success', message: `Successfully booked ${ticketCount} tickets for ${selectedEvent.name}!` });
      setIsModalOpen(false);
      fetchEvents(); // Refresh data mathematically
    } catch (error) {
      setNotification({ type: 'error', message: error.response?.data?.detail || 'Booking failed' });
    }
    
    // Clear notification after 3 seconds
    setTimeout(() => setNotification(null), 3000);
  };

  const openBookingModal = (event) => {
    setSelectedEvent(event);
    setTicketCount(1);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Ambient Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 backdrop-blur-xl bg-slate-900/60 border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"></path></svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Ticket<span className="text-indigo-400">X</span></h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400 hidden md:block">Discover & Book Seamlessly</span>
          <button className="px-5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm font-medium">Sign In</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Events</span>
            </h2>
            <p className="text-slate-400 max-w-xl text-lg">
              Secure your spot at the most anticipated events. Mathematical precision guarantees you never overbook.
            </p>
          </div>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <input 
              type="text" 
              placeholder="Search events, venues..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-white placeholder-slate-500 backdrop-blur-md"
            />
          </div>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div className={`fixed top-24 right-8 z-50 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-xl border animate-fade-in-down ${
            notification.type === 'success' 
              ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-200' 
              : 'bg-red-500/10 border-red-500/50 text-red-200'
          }`}>
            <div className="flex items-center gap-3">
              {notification.type === 'success' 
                ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              }
              <span className="font-medium">{notification.message}</span>
            </div>
          </div>
        )}

        {/* Event Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-32 bg-white/5 rounded-3xl border border-white/10">
            <svg className="w-16 h-16 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
            <h3 className="text-xl font-semibold text-slate-300">No events found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search criteria or create a new event via the API.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div key={event.id} className="group relative bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between">
                
                {/* Card Header */}
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {event.category}
                    </span>
                    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${
                      event.seats_available > 0 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                        : 'bg-red-500/10 text-red-400 border-red-500/30'
                    }`}>
                      {event.seats_available} Seats Left
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-indigo-300 transition-colors">{event.name}</h3>
                  <p className="text-slate-400 text-sm flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    {event.venue}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-6 pt-6 border-t border-white/10 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Price per ticket</p>
                    <p className="text-2xl font-bold text-white">₹{event.ticket_price.toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => openBookingModal(event)}
                    disabled={event.seats_available === 0}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                      event.seats_available === 0 
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-95'
                    }`}
                  >
                    {event.seats_available === 0 ? 'Sold Out' : 'Book Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Booking Modal */}
      {isModalOpen && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-800 border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-scale-up">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/10 relative">
              <h3 className="text-2xl font-bold text-white">Complete Booking</h3>
              <p className="text-indigo-300 mt-1">{selectedEvent.name}</p>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center text-sm text-slate-400 bg-white/5 p-4 rounded-xl border border-white/5">
                <span>Available Seats:</span>
                <span className="font-bold text-white">{selectedEvent.seats_available}</span>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Number of Tickets</label>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-xl font-bold transition-colors"
                  >-</button>
                  <input 
                    type="number" 
                    value={ticketCount}
                    onChange={(e) => setTicketCount(Math.min(selectedEvent.seats_available, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="flex-1 bg-transparent text-center text-3xl font-bold text-white outline-none"
                  />
                  <button 
                    onClick={() => setTicketCount(Math.min(selectedEvent.seats_available, ticketCount + 1))}
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-xl font-bold transition-colors"
                  >+</button>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className="text-slate-400">Total Price:</span>
                <span className="text-3xl font-bold text-white">₹{(selectedEvent.ticket_price * ticketCount).toLocaleString()}</span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-white/5 border-t border-white/10">
              <button 
                onClick={handleBook}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/25 transition-all active:scale-95"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;