import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';
import { useCreateReviewMutation } from '../app/api';
import {
  StarIcon,
  ChatBubbleLeftRightIcon,
  UserCircleIcon,
  CalendarIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';

function Reviews() {
  const user = useSelector(selectCurrentUser);
  const [activeTab, setActiveTab] = useState('received'); // 'received', 'given', 'write'
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedPro, setSelectedPro] = useState('');
  const [jobId, setJobId] = useState('');
  
  const [createReview, { isLoading }] = useCreateReviewMutation();
  
  // Mock data for demonstration
  const mockReviewsReceived = [
    {
      id: 1,
      rating: 5,
      comment: 'Excellent work! Fixed my electrical issue quickly and professionally.',
      customer_name: 'Sarah Johnson',
      job_title: 'Electrical Panel Upgrade',
      date: '2024-01-10',
    },
    {
      id: 2,
      rating: 4,
      comment: 'Good service, but arrived 30 minutes late.',
      customer_name: 'Mike Chen',
      job_title: 'Plumbing Repair',
      date: '2024-01-05',
    },
    {
      id: 3,
      rating: 5,
      comment: 'Highly recommended! Will definitely hire again.',
      customer_name: 'Emily Rodriguez',
      job_title: 'Solar Panel Installation',
      date: '2023-12-20',
    },
  ];
  
  const mockReviewsGiven = [
    {
      id: 1,
      rating: 5,
      comment: 'Great service, very professional.',
      pro_name: 'John Smith Electric',
      job_title: 'Light Installation',
      date: '2024-01-12',
    },
  ];
  
  const mockCompletedJobs = [
    { id: 1, title: 'Kitchen Faucet Replacement', pro_name: 'Plumbing Pros', pro_id: 101 },
    { id: 2, title: 'Electrical Outlet Installation', pro_name: 'Sparky Electric', pro_id: 102 },
    { id: 3, title: 'Drywall Repair', pro_name: 'Handyman Helpers', pro_id: 103 },
  ];
  
  const calculateAverageRating = (reviews) => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / reviews.length;
  };
  
  const avgRatingReceived = calculateAverageRating(mockReviewsReceived);
  const avgRatingGiven = calculateAverageRating(mockReviewsGiven);
  
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!selectedPro || !jobId || !comment.trim()) {
      alert('Please fill in all required fields');
      return;
    }
    
    const pro = mockCompletedJobs.find(job => job.id === parseInt(jobId));
    
    try {
      await createReview({
        pro_id: pro.pro_id,
        job_id: parseInt(jobId),
        rating: rating,
        comment: comment,
      }).unwrap();
      
      // Reset form
      setRating(5);
      setComment('');
      setSelectedPro('');
      setJobId('');
      
      alert('Review submitted successfully!');
      setActiveTab('given');
    } catch (error) {
      console.error('Failed to submit review:', error);
      alert('Failed to submit review. Please try again.');
    }
  };
  
  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? 'button' : 'span'}
            onClick={interactive ? () => onRatingChange(star) : undefined}
            className={`${
              interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''
            }`}
          >
            <StarIcon
              className={`h-6 w-6 ${
                star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };
  
  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Please Login</h1>
        <p className="text-gray-600">You need to be logged in to view reviews.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reviews & Ratings</h1>
        <p className="text-gray-600 mt-2">
          {user.role === 'pro' 
            ? 'Manage your reputation and read client feedback'
            : 'Read reviews and share your experiences with professionals'}
        </p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {user.role === 'pro' ? (
          <>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <StarIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Average Rating</p>
                  <div className="flex items-center">
                    <p className="text-2xl font-bold text-gray-900">{avgRatingReceived.toFixed(1)}</p>
                    <div className="ml-2">
                      {renderStars(avgRatingReceived)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Based on {mockReviewsReceived.length} reviews
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <ChatBubbleLeftRightIcon className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">98%</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Quick response to inquiries
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <StarIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Average Rating Given</p>
                  <div className="flex items-center">
                    <p className="text-2xl font-bold text-gray-900">{avgRatingGiven.toFixed(1)}</p>
                    <div className="ml-2">
                      {renderStars(avgRatingGiven)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {mockReviewsGiven.length} review{mockReviewsGiven.length !== 1 ? 's' : ''} submitted
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircleIcon className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Completed Jobs</p>
                  <p className="text-2xl font-bold text-gray-900">{mockCompletedJobs.length}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {mockCompletedJobs.length - mockReviewsGiven.length} pending review{mockCompletedJobs.length - mockReviewsGiven.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {user.role === 'pro' ? (
            <>
              <button
                onClick={() => setActiveTab('received')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'received'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Reviews Received
                <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  {mockReviewsReceived.length}
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('given')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'given'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Reviews Given
                <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  {mockReviewsGiven.length}
                </span>
              </button>
              
              <button
                onClick={() => setActiveTab('write')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'write'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Write a Review
                <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  {mockCompletedJobs.length - mockReviewsGiven.length}
                </span>
              </button>
            </>
          )}
        </nav>
      </div>
      
      {/* Content */}
      {activeTab === 'write' ? (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Write a Review
            </h2>
            
            <form onSubmit={handleSubmitReview} className="space-y-6 max-w-2xl">
              {/* Select Job */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Completed Job *
                </label>
                <select
                  value={jobId}
                  onChange={(e) => {
                    setJobId(e.target.value);
                    const job = mockCompletedJobs.find(j => j.id === parseInt(e.target.value));
                    if (job) setSelectedPro(job.pro_name);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Choose a completed job...</option>
                  {mockCompletedJobs
                    .filter(job => !mockReviewsGiven.some(r => r.job_title === job.title))
                    .map(job => (
                      <option key={job.id} value={job.id}>
                        {job.title} - {job.pro_name}
                      </option>
                    ))}
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  Only completed jobs are available for review
                </p>
              </div>
              
              {/* Professional */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Professional
                </label>
                <div className="p-3 bg-gray-50 rounded border">
                  <p className="font-medium text-gray-900">
                    {selectedPro || 'Select a job above'}
                  </p>
                </div>
              </div>
              
              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Rating *
                </label>
                <div className="flex items-center space-x-2">
                  {renderStars(rating, true, setRating)}
                  <span className="ml-2 text-lg font-semibold text-gray-900">
                    {rating}.0
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Poor</span>
                  <span>Excellent</span>
                </div>
              </div>
              
              {/* Comment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Review *
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="5"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Share details of your experience with this professional..."
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Be honest and specific about your experience
                </p>
              </div>
              
              {/* Tips */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex">
                  <ExclamationCircleIcon className="h-5 w-5 text-blue-400 mr-2" />
                  <div>
                    <h4 className="text-sm font-medium text-blue-900">Review Tips</h4>
                    <ul className="text-sm text-blue-700 mt-1 space-y-1">
                      <li>• Mention specific things you liked or could be improved</li>
                      <li>• Keep it factual and avoid personal attacks</li>
                      <li>• Your review will be public and help others choose</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Submitting...' : 'Submit Review'}
                </button>
                <p className="text-xs text-gray-500 mt-2">
                  Once submitted, your review cannot be edited
                </p>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* Reviews List */
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              {activeTab === 'received' ? 'Reviews Received' : 'Reviews Given'}
            </h2>
            
            {(activeTab === 'received' ? mockReviewsReceived : mockReviewsGiven).length === 0 ? (
              <div className="text-center py-12">
                <ChatBubbleLeftRightIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No reviews yet
                </h3>
                <p className="text-gray-600">
                  {activeTab === 'received'
                    ? 'You haven\'t received any reviews yet'
                    : 'You haven\'t written any reviews yet'}
                </p>
                {activeTab === 'given' && (
                  <button
                    onClick={() => setActiveTab('write')}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Write Your First Review
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {(activeTab === 'received' ? mockReviewsReceived : mockReviewsGiven).map(review => (
                  <div key={review.id} className="border rounded-lg p-6 hover:bg-gray-50">
                    <div className="flex flex-col md:flex-row md:items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <div className="h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center">
                              <UserCircleIcon className="h-8 w-8 text-gray-400" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold text-gray-900">
                                {activeTab === 'received' ? review.customer_name : review.pro_name}
                              </h3>
                              <div className="flex items-center text-sm text-gray-500">
                                <CalendarIcon className="h-4 w-4 mr-1" />
                                {new Date(review.date).toLocaleDateString()}
                              </div>
                            </div>
                            
                            <div className="mt-1">
                              {renderStars(review.rating)}
                            </div>
                            
                            <div className="mt-3">
                              <p className="text-gray-700">{review.comment}</p>
                            </div>
                            
                            <div className="mt-4">
                              <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded">
                                {review.job_title}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {activeTab === 'received' && (
                      <div className="mt-4 pt-4 border-t">
                        <button className="text-sm text-blue-600 hover:text-blue-800">
                          Reply to this review
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Reviews;