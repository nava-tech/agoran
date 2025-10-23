import React from 'react';

const MessagesPage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Messages (BETA)</h1>
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <p className="text-yellow-800">
          This feature is currently in development. Direct messaging will be available soon!
        </p>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">
          You'll be able to send private messages to other Agora users once this feature is complete.
        </p>
      </div>
    </div>
  );
};

export default MessagesPage;
