import { X, Star } from 'lucide-react';
import { useState } from 'react';

interface RatingReviewModalProps {
  appointment: any;
  onClose: () => void;
  onRatingSubmitted: (appointmentId: number) => void;
}

export function RatingReviewModal({ appointment, onClose, onRatingSubmitted }: RatingReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedReview, setSelectedReview] = useState('');

  const predefinedReviews = [
    'Excellent consultation and care',
    'Very professional and helpful',
    'Quick diagnosis and treatment',
    'Highly recommended doctor'
  ];

  const handleSubmit = () => {
    if (rating > 0 && selectedReview) {
      onRatingSubmitted(appointment.id);
      onClose();
    }
  };

  return (
    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-white rounded-[32px] shadow-2xl animate-scale-up">
        {/* Modal Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[#2D3748] text-[20px] font-bold">Rate Your Visit</h3>
            <button
              onClick={onClose}
              className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X size={18} className="text-[#4A5568]" />
            </button>
          </div>
          <p className="text-[#718096] text-sm">Share your experience with {appointment.doctorName}</p>
        </div>

        {/* Modal Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Doctor Info */}
          <div className="flex items-center space-x-4 bg-gray-50 rounded-2xl p-4">
            <img
              src={appointment.doctorImage}
              alt={appointment.doctorName}
              className="w-16 h-16 rounded-2xl object-cover"
            />
            <div>
              <p className="text-[#2D3748] mb-1">{appointment.doctorName}</p>
              <p className="text-[#718096] text-sm">{appointment.specialty}</p>
            </div>
          </div>

          {/* Star Rating */}
          <div>
            <p className="text-[#2D3748] mb-3 text-center">How was your experience?</p>
            <div className="flex items-center justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110 active:scale-95"
                >
                  <Star
                    size={40}
                    className={`transition-colors ${
                      star <= (hoveredRating || rating)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    fill={star <= (hoveredRating || rating) ? '#FBBF24' : 'none'}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-center text-[#0A6659] text-sm mt-2 font-medium">
                {rating === 5 && 'Excellent!'}
                {rating === 4 && 'Great!'}
                {rating === 3 && 'Good'}
                {rating === 2 && 'Fair'}
                {rating === 1 && 'Poor'}
              </p>
            )}
          </div>

          {/* Predefined Reviews */}
          <div>
            <p className="text-[#2D3748] mb-3">Select your feedback</p>
            <div className="space-y-3">
              {predefinedReviews.map((review, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedReview(review)}
                  className={`w-full p-4 rounded-2xl text-left transition-all ${
                    selectedReview === review
                      ? 'bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] text-white shadow-lg scale-[1.02]'
                      : 'bg-gray-50 text-[#2D3748] hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{review}</span>
                    {selectedReview === review && (
                      <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-[#0A6659] rounded-full" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-gray-100">
          <button
            onClick={handleSubmit}
            disabled={rating === 0 || !selectedReview}
            className={`w-full py-4 rounded-[20px] text-white shadow-lg transition-all ${
              rating === 0 || !selectedReview
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] hover:scale-[1.02] active:scale-[0.98] hover:shadow-xl'
            }`}
          >
            Submit Review
          </button>
          <button
            onClick={onClose}
            className="w-full py-3 mt-2 text-[#718096] text-sm hover:text-[#4A5568] transition-colors"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}