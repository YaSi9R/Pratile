const mongoose = require('mongoose');

const RequirementSchema = new mongoose.Schema(
  {
    // Basic event details
    eventName: {
      type: String,
      required: true,
      trim: true,
    },
    eventType: {
      type: String,
      required: true,
      enum: ['wedding', 'corporate', 'birthday', 'concert', 'festival', 'conference', 'other'],
    },
    date: {
      type: Date,
      required: true,
    },
    dateRangeEnd: {
      type: Date,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    venue: {
      type: String,
      trim: true,
    },

    // Hiring type categorization
    hiringType: {
      type: String,
      required: true,
      enum: ['planner', 'performer', 'crew'],
      index: true, // Index for faster filtering
    },

    // Event Planner specific fields
    plannerSpecifics: {
      budgetRange: {
        type: String,
        enum: ['under-5k', '5k-10k', '10k-25k', '25k-50k', 'over-50k'],
      },
      teamSize: {
        type: Number,
      },
    },

    // Performer specific fields
    performerSpecifics: {
      performanceType: {
        type: String,
        enum: ['dj', 'live-band', 'comedian', 'dancer', 'magician', 'other'],
      },
      duration: {
        type: Number, // in hours
      },
    },

    // Crew specific fields
    crewSpecifics: {
      crewRole: {
        type: String,
        enum: ['sound-technician', 'lighting', 'stagehand', 'security', 'catering', 'other'],
      },
      experience: {
        type: String,
        enum: ['entry', 'intermediate', 'expert'],
      },
    },

    // Metadata
    status: {
      type: String,
      enum: ['active', 'filled', 'cancelled'],
      default: 'active',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

// Create text index for search
RequirementSchema.index({ eventName: 'text', location: 'text' });

// Compound index for filtering by hiring type and status
RequirementSchema.index({ hiringType: 1, status: 1 });

module.exports = mongoose.model('Requirement', RequirementSchema);
