import mongoose from 'mongoose';

const SchedulingCaseSchema = new mongoose.Schema(
  {
    requestId: { type: Number, index: true },
    company: { type: String, required: true },
    interviewer: String,
    interviewerEmail: String,
    candidate: { type: String, required: true },
    candidateEmail: String,
    candidatePhone: String,
    schedulingMethod: String,
    round: String,
    calendlyLink: String,
    addedOn: { type: Date, required: true },
    owner: { type: String, enum: ['Ram', 'Shyam', 'Manager', 'Unassigned'], default: 'Unassigned' },
    currentStatus: { type: String, default: 'New' },
    intentCategory: { type: String, default: 'Unknown' },
    proofStatus: { type: String, default: 'Not Required Yet' },
    proofType: { type: String, default: 'Not Available' },
    proofNote: String,
    scheduledAt: Date,
    exceptionFlag: { type: Boolean, default: false },
    exceptionType: String,
    finalReasonCode: String,
    faultCategory: String,
    notes: String,
    attempts: { type: Number, default: 0 },
    lastActionAt: Date,
    auditTrail: [
      {
        action: String,
        by: String,
        at: { type: Date, default: Date.now },
        note: String
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model('SchedulingCase', SchedulingCaseSchema);
