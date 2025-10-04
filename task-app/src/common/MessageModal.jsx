import React from 'react';

const MessageModal = ({ isOpen, type = 'success', message, onClose }) => {
  if (!isOpen) return null;

  const bgColor = type === 'success' ? 'bg-green-100' : 'bg-red-100';
  const borderColor = type === 'success' ? 'border-green-400' : 'border-red-400';
  const textColor = type === 'success' ? 'text-green-700' : 'text-red-700';
  const icon = type === 'success'
    ? (
      <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
    )
    : (
      <svg className="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
    );

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 bg-opacity-50 z-50">
      <div className={`rounded-lg shadow-lg p-6 border ${bgColor} ${borderColor} flex flex-col items-center max-w-sm w-full`}>
        <div className="flex items-center mb-4">
          {icon}
          <span className={`font-semibold text-lg ${textColor}`}>{type === 'success' ? 'Success' : 'Error'}</span>
        </div>
        <div className={`mb-4 ${textColor}`}>{message}</div>
        <button
          className="px-4 py-2 rounded bg-violet-600 text-white font-medium hover:bg-violet-700"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default MessageModal;
