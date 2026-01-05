const PlaybackModal = ({ call, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 relative">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">{call.name}</h2>
        <audio controls className="w-full">
          <source src={call.audioUrl} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-900 dark:hover:text-white"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default PlaybackModal;
