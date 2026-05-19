export function getNextBestAction(caseDoc) {
  const status = caseDoc.currentStatus;
  const risk = caseDoc.slaRisk;

  if (status === 'New') return 'Validate and send Email + WhatsApp';
  if (status === 'Email + WhatsApp Sent') return 'Send reminder';
  if (status === 'Candidate Promised') return 'Call and guide live booking; do not close without proof';
  if (status === 'Verification Pending') return 'Ask for proof';
  if (status === 'Calendly No Slots') return 'Escalate to company for slots';
  if (status === 'Calendly Link Broken') return 'Escalate to company for corrected link';
  if (status === 'Deferred - Genuine Reason') return 'Pause and follow up later';
  if (status === 'Scheduled - Proof Verified') return 'Closed - proof verified';
  if (risk === 'Red') return 'Call now / escalate if no progress';
  if (risk === 'Black') return 'Manager review - SLA breached';

  return 'Follow next action';
}

export function mapOutcomeToUpdate(outcome) {
  const mapping = {
    'Scheduled with Proof': {
      currentStatus: 'Scheduled - Proof Verified',
      proofStatus: 'Verified',
      finalReasonCode: 'Scheduled Successfully',
      faultCategory: 'No fault / duplicate'
    },
    'No Answer': {
      currentStatus: 'Unreachable',
      finalReasonCode: 'Candidate Unresponsive',
      faultCategory: 'Candidate-side'
    },
    'Candidate Promised': {
      currentStatus: 'Candidate Promised',
      intentCategory: 'Medium Intent'
    },
    'Need More Time': {
      currentStatus: 'Deferred - Genuine Reason',
      intentCategory: 'Genuine Blocker',
      finalReasonCode: 'Candidate Deferred - Genuine Reason',
      faultCategory: 'Candidate-side'
    },
    'Link Issue': {
      currentStatus: 'Calendly Link Broken',
      exceptionFlag: true,
      exceptionType: 'Calendly Link Broken',
      finalReasonCode: 'Calendly Link Broken',
      faultCategory: 'Company-side'
    },
    'Not Interested': {
      currentStatus: 'Closed - Not Interested',
      finalReasonCode: 'Candidate No Longer Interested',
      faultCategory: 'Candidate-side'
    },
    'Wrong Contact': {
      currentStatus: 'Wrong Contact Details',
      exceptionFlag: true,
      exceptionType: 'Wrong Contact Details',
      finalReasonCode: 'Wrong Contact Details',
      faultCategory: 'Candidate-side'
    },
    Escalate: {
      currentStatus: 'Escalated',
      exceptionFlag: true,
      exceptionType: 'Needs Manager Review'
    }
  };

  return mapping[outcome] || {};
}
