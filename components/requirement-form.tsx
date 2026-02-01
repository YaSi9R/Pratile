'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

type HiringType = 'planner' | 'performer' | 'crew' | null;

interface FormData {
  eventName: string;
  eventType: string;
  date: string;
  dateRangeEnd?: string;
  location: string;
  venue?: string;
  hiringType: HiringType;
  // Dynamic fields based on hiring type
  plannerSpecifics?: {
    budgetRange: string;
    teamSize: string;
  };
  performerSpecifics?: {
    performanceType: string;
    duration: string;
  };
  crewSpecifics?: {
    crewRole: string;
    experience: string;
  };
}

export default function RequirementForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    eventName: '',
    eventType: '',
    date: '',
    location: '',
    hiringType: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNestedChange = (category: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [category]: {
        ...(prev[category as keyof FormData] as Record<string, string>),
        [field]: value,
      },
    }));
  };

  const handleHiringTypeSelect = (type: HiringType) => {
    setFormData(prev => ({
      ...prev,
      hiringType: type,
    }));
    setStep(3);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/requirements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      const result = await response.json();

      
      alert('✅ Requirement submitted successfully!');

      router.push(`/success?id=${result.id}`);

    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'An error occurred';

      setErrorMessage(errorMsg);

      // ❌ ERROR ALERT
      alert(`❌ Submission failed: ${errorMsg}`);
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">GoPratle Requirements</h1>
          <p className="text-gray-600">Post an event and find the perfect team</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3, 4].map(num => (
            <div key={num} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${num <= step
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-600'
                  }`}
              >
                {num}
              </div>
              {num < 4 && (
                <div
                  className={`w-12 h-1 mx-2 transition-all ${num < step ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="p-8">
          {/* Step 1: Basic Event Details */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Event Details</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Name
                </label>
                <Input
                  type="text"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleInputChange}
                  placeholder="e.g., Annual Company Gala"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Type
                </label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select event type</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="concert">Concert</option>
                  <option value="festival">Festival</option>
                  <option value="conference">Conference</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <Input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date (if range)
                  </label>
                  <Input
                    type="date"
                    name="dateRangeEnd"
                    value={formData.dateRangeEnd || ''}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <Input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g., New York, NY"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Venue (Optional)
                </label>
                <Input
                  type="text"
                  name="venue"
                  value={formData.venue || ''}
                  onChange={handleInputChange}
                  placeholder="e.g., Grand Ballroom at The Plaza"
                  className="w-full"
                />
              </div>

              <Button
                onClick={() => {
                  if (formData.eventName && formData.eventType && formData.date && formData.location) {
                    setStep(2);
                  } else {
                    setErrorMessage('Please fill in all required fields');
                  }
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
              >
                Continue
              </Button>
            </div>
          )}

          {/* Step 2: Select Hiring Type */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Who do you need?</h2>
              <p className="text-gray-600 text-sm">
                Select the type of professional you want to hire
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    id: 'planner',
                    title: 'Event Planner',
                    description: 'Full planning and coordination',
                    icon: '📋',
                  },
                  {
                    id: 'performer',
                    title: 'Performer',
                    description: 'Music, entertainment, or talent',
                    icon: '🎤',
                  },
                  {
                    id: 'crew',
                    title: 'Crew',
                    description: 'Technical, setup, or support staff',
                    icon: '👷',
                  },
                ].map(option => (
                  <button
                    key={option.id}
                    onClick={() => handleHiringTypeSelect(option.id as HiringType)}
                    className={`p-6 rounded-lg border-2 transition-all text-center ${formData.hiringType === option.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                      }`}
                  >
                    <div className="text-4xl mb-2">{option.icon}</div>
                    <h3 className="font-bold text-gray-900 mb-1">{option.title}</h3>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </button>
                ))}
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(1)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-semibold"
                >
                  Back
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Dynamic Fields Based on Hiring Type */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {formData.hiringType === 'planner'
                  ? 'Event Planner Details'
                  : formData.hiringType === 'performer'
                    ? 'Performer Details'
                    : 'Crew Details'}
              </h2>

              {formData.hiringType === 'planner' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      value={formData.plannerSpecifics?.budgetRange || ''}
                      onChange={e =>
                        handleNestedChange('plannerSpecifics', 'budgetRange', e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-5k">Under $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="over-50k">Over $50,000</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Team Size Needed
                    </label>
                    <Input
                      type="number"
                      placeholder="Number of planning team members"
                      value={formData.plannerSpecifics?.teamSize || ''}
                      onChange={e =>
                        handleNestedChange('plannerSpecifics', 'teamSize', e.target.value)
                      }
                    />
                  </div>
                </>
              )}

              {formData.hiringType === 'performer' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Performance Type
                    </label>
                    <select
                      value={formData.performerSpecifics?.performanceType || ''}
                      onChange={e =>
                        handleNestedChange('performerSpecifics', 'performanceType', e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select performance type</option>
                      <option value="dj">DJ</option>
                      <option value="live-band">Live Band</option>
                      <option value="comedian">Comedian</option>
                      <option value="dancer">Dancer</option>
                      <option value="magician">Magician</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration (hours)
                    </label>
                    <Input
                      type="number"
                      placeholder="Performance duration"
                      value={formData.performerSpecifics?.duration || ''}
                      onChange={e =>
                        handleNestedChange('performerSpecifics', 'duration', e.target.value)
                      }
                    />
                  </div>
                </>
              )}

              {formData.hiringType === 'crew' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Crew Role
                    </label>
                    <select
                      value={formData.crewSpecifics?.crewRole || ''}
                      onChange={e =>
                        handleNestedChange('crewSpecifics', 'crewRole', e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select crew role</option>
                      <option value="sound-technician">Sound Technician</option>
                      <option value="lighting">Lighting Technician</option>
                      <option value="stagehand">Stagehand</option>
                      <option value="security">Security</option>
                      <option value="catering">Catering Staff</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Experience Level
                    </label>
                    <select
                      value={formData.crewSpecifics?.experience || ''}
                      onChange={e =>
                        handleNestedChange('crewSpecifics', 'experience', e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select experience level</option>
                      <option value="entry">Entry Level</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>
                </>
              )}

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(2)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-semibold"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
                >
                  Review & Submit
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Review Your Requirement</h2>

              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Event Name</p>
                  <p className="text-lg text-gray-900">{formData.eventName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Event Type</p>
                    <p className="text-gray-900 capitalize">{formData.eventType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Date</p>
                    <p className="text-gray-900">
                      {formData.date}
                      {formData.dateRangeEnd && ` - ${formData.dateRangeEnd}`}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Location</p>
                    <p className="text-gray-900">{formData.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Venue</p>
                    <p className="text-gray-900">{formData.venue || 'Not specified'}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 font-semibold">Hiring Type</p>
                  <p className="text-lg font-semibold text-blue-600 capitalize">
                    {formData.hiringType}
                  </p>
                </div>

                {formData.hiringType === 'planner' && formData.plannerSpecifics && (
                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-600 font-semibold mb-2">Planner Specifics</p>
                    <p className="text-gray-900">
                      Budget: {formData.plannerSpecifics.budgetRange || 'Not specified'}
                    </p>
                    <p className="text-gray-900">
                      Team Size: {formData.plannerSpecifics.teamSize || 'Not specified'}
                    </p>
                  </div>
                )}

                {formData.hiringType === 'performer' && formData.performerSpecifics && (
                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-600 font-semibold mb-2">Performer Specifics</p>
                    <p className="text-gray-900">
                      Type: {formData.performerSpecifics.performanceType || 'Not specified'}
                    </p>
                    <p className="text-gray-900">
                      Duration: {formData.performerSpecifics.duration || 'Not specified'} hours
                    </p>
                  </div>
                )}

                {formData.hiringType === 'crew' && formData.crewSpecifics && (
                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-600 font-semibold mb-2">Crew Specifics</p>
                    <p className="text-gray-900">
                      Role: {formData.crewSpecifics.crewRole || 'Not specified'}
                    </p>
                    <p className="text-gray-900">
                      Experience: {formData.crewSpecifics.experience || 'Not specified'}
                    </p>
                  </div>
                )}
              </div>

              {errorMessage && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {errorMessage}
                </div>
              )}

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(3)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-semibold"
                >
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-2 rounded-lg font-semibold"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Requirement'}
                </Button>
              </div>
            </div>
          )}

          {/* Error message display */}
          {errorMessage && step < 4 && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {errorMessage}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
