import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  complaintText: {
    type: String,
    required: [true, 'Complaint text is required'],
    trim: true
  },
  analysis: {
    interpretation: String,
    sections: [{
      section: String,
      act: String,
      title: String,
      description: String,
      penalties: String,
      procedure: String,
      keywords: [String],
      sources: [String]
    }],
    portals: [{
      name: String,
      url: String
    }],
    support: [String],
    helplines: [{
      name: String,
      value: String
    }]
  },
  status: {
    type: String,
    enum: ['draft', 'submitted', 'resolved'],
    default: 'draft'
  },
  notes: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
complaintSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model('Complaint', complaintSchema);

