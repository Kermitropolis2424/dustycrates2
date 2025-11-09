import React from 'react';
import { Mic } from 'lucide-react';

const MicRating = ({ rating }) => {
  const fullMics = Math.floor(rating);
  const hasHalfMic = rating % 1 !== 0;

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullMics)].map((_, i) => (
        <Mic key={`full-${i}`} className="w-6 h-6" style={{ fill: '#B22222', color: '#B22222' }} />
      ))}
      {hasHalfMic && (
        <div className="relative w-6 h-6">
          <Mic className="w-6 h-6 absolute" style={{ color: '#e5e7eb' }} />
          <div style={{ width: '50%', overflow: 'hidden' }}>
            <Mic className="w-6 h-6" style={{ fill: '#B22222', color: '#B22222' }} />
          </div>
        </div>
      )}
      {[...Array(5 - Math.ceil(rating))].map((_, i) => (
        <Mic key={`empty-${i}`} className="w-6 h-6" style={{ color: '#e5e7eb' }} />
      ))}
    </div>
  );
};

export default MicRating;
