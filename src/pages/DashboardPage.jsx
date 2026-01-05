import { useState } from "react";
import SearchBar from "../components/Dashboard/SearchBar";
import StatsSection from "../components/Dashboard/StatsSection";
import CallTable from "../components/Dashboard/CallTable";

// Mock Data (same as before)
const callStats = [
  {
    title: "Today",
    date: "16 Dec 2025",
    stats: [
      { label: "Total Calls", value: 5 },
      { label: "Call Duration", value: "12:45" },
      { label: "Incoming", value: 3, color: "text-green-600" },
      { label: "Incoming Duration", value: "7:20", color: "text-green-600" },
      { label: "Outgoing", value: 2, color: "text-orange-500" },
      { label: "Outgoing Duration", value: "5:25", color: "text-orange-500" },
      { label: "Missed", value: 0, color: "text-red-600" },
      { label: "Rejected", value: 0, color: "text-red-400" },
      { label: "Never Attended", value: 0, color: "text-red-400" },
      { label: "Not Pickup by Client", value: 0, color: "text-red-400" },
      { label: "Unique Clients", value: 4 },
      { label: "Working Hours", value: "8:00" },
      { label: "Connected Calls", value: 5 },
    ],
  },
  {
    title: "Yesterday",
    date: "15 Dec 2025",
    stats: [
      { label: "Total Calls", value: 8 },
      { label: "Call Duration", value: "18:30" },
      { label: "Incoming", value: 5, color: "text-green-600" },
      { label: "Incoming Duration", value: "10:15", color: "text-green-600" },
      { label: "Outgoing", value: 3, color: "text-orange-500" },
      { label: "Outgoing Duration", value: "8:15", color: "text-orange-500" },
      { label: "Missed", value: 2, color: "text-red-600" },
      { label: "Rejected", value: 1, color: "text-red-400" },
      { label: "Unique Clients", value: 6 },
      { label: "Working Hours", value: "8:00" },
      { label: "Connected Calls", value: 8 },
    ],
  },
  {
    title: "Last Week",
    date: "9-15 Dec 2025",
    stats: [
      { label: "Total Calls", value: 42 },
      { label: "Call Duration", value: "96:20" },
      { label: "Incoming", value: 28, color: "text-green-600" },
      { label: "Incoming Duration", value: "56:45", color: "text-green-600" },
      { label: "Outgoing", value: 14, color: "text-orange-500" },
      { label: "Outgoing Duration", value: "39:35", color: "text-orange-500" },
      { label: "Missed", value: 5, color: "text-red-600" },
      { label: "Rejected", value: 3, color: "text-red-400" },
      { label: "Unique Clients", value: 18 },
      { label: "Working Hours", value: "40:00" },
      { label: "Connected Calls", value: 42 },
    ],
  },
];

const mockCalls = [
  { 
    id: 1,
    name: "John Doe", 
    callerId: "+123456789", 
    date: "2025-12-16", 
    time: "10:30 AM",
    duration: "3:45", 
    type: "Incoming",
    status: "Completed",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
  },
  { 
    id: 2,
    name: "Jane Smith", 
    callerId: "+987654321", 
    date: "2025-12-16", 
    time: "11:15 AM",
    duration: "2:30", 
    type: "Outgoing",
    status: "Completed",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" 
  },
  { 
    id: 3,
    name: "Robert Johnson", 
    callerId: "+112233445", 
    date: "2025-12-15", 
    time: "2:45 PM",
    duration: "4:20", 
    type: "Incoming",
    status: "Missed",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" 
  },
  { 
    id: 4,
    name: "Sarah Williams", 
    callerId: "+556677889", 
    date: "2025-12-15", 
    time: "4:20 PM",
    duration: "1:15", 
    type: "Outgoing",
    status: "Completed",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" 
  },
];

const DashboardPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCall, setSelectedCall] = useState(null);
  
  const filteredCalls = mockCalls.filter(
    (call) =>
      call.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      call.callerId.includes(searchTerm) ||
      call.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePlayAudio = (call) => {
    setSelectedCall(call);
  };

  const handleCloseModal = () => {
    setSelectedCall(null);
  };

  return (
    <div className="space-y-6">
      {/* Header with Search */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Call Statistics Dashboard</h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">Monitor and analyze your call performance</p>
        </div>
        <div className="w-full sm:w-64">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {callStats.map((section, idx) => (
          <StatsSection key={idx} title={section.title} date={section.date} stats={section.stats} />
        ))}
      </div>

      {/* Calls Table Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">Recent Calls</h2>
          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {filteredCalls.length} calls found
            </span>
            <button className="px-4 py-2 bg-blue-500 hover:bg-blue-800 text-white rounded-lg text-sm font-medium transition-colors">
              Export CSV
            </button>
          </div>
        </div>
        <CallTable calls={filteredCalls} onPlayAudio={handlePlayAudio} />
      </div>

      {/* Audio Playback Modal */}
      {selectedCall && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-4 sm:p-6 relative animate-fade-in">
            <div className="absolute top-3 right-3">
              <button
                onClick={handleCloseModal}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors"
                aria-label="Close"
              >
                <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="mb-4 sm:mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{selectedCall.name}</h3>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                <span>{selectedCall.callerId}</span>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-slate-600 dark:text-slate-400">
                  {selectedCall.type}
                </span>
                <span className="whitespace-nowrap">{selectedCall.date} • {selectedCall.time}</span>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
              <audio 
                controls 
                className="w-full"
                autoPlay
              >
                <source src={selectedCall.audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
            
            <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span>Duration: {selectedCall.duration}</span>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${selectedCall.status === 'Completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'}`}>
                {selectedCall.status}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;