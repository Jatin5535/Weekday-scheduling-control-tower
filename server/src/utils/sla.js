export function hoursSince(date) {
  return Math.max(0, (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60));
}

export function getSlaRisk(addedOn, currentStatus = '') {
  if (currentStatus === 'Scheduled - Proof Verified' || currentStatus.startsWith('Closed')) {
    return 'Closed';
  }

  const h = hoursSince(addedOn);
  if (h < 6) return 'Green';
  if (h < 18) return 'Amber';
  if (h < 24) return 'Red';
  return 'Black';
}

export function getSlaLeftHours(addedOn) {
  return Math.round((24 - hoursSince(addedOn)) * 10) / 10;
}

export function isScheduledWithin24h(addedOn, scheduledAt) {
  if (!scheduledAt) return false;
  const diff = (new Date(scheduledAt).getTime() - new Date(addedOn).getTime()) / (1000 * 60 * 60);
  return diff <= 24;
}

export function isControllable(finalReasonCode = '') {
  const uncontrollable = new Set([
    'Calendly Link Broken',
    'Calendly No Slots',
    'Wrong Contact Details',
    'Duplicate Request',
    'Candidate Deferred - Genuine Reason',
    'Candidate No Longer Interested',
    'Company Delayed Response'
  ]);

  return !uncontrollable.has(finalReasonCode);
}
