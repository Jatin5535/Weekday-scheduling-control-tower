import { caseRepository } from '../repository/caseRepository.js';
import { getSlaRisk, getSlaLeftHours, isControllable, isScheduledWithin24h } from '../utils/sla.js';
import { getNextBestAction, mapOutcomeToUpdate } from '../utils/nextAction.js';

function enrichCase(item) {
  const plain = item.toObject ? item.toObject() : item;
  const slaRisk = getSlaRisk(plain.addedOn, plain.currentStatus);
  return {
    ...plain,
    slaRisk,
    slaLeftHours: getSlaLeftHours(plain.addedOn),
    nextBestAction: getNextBestAction({ ...plain, slaRisk }),
    controllableSla: isControllable(plain.finalReasonCode),
    scheduledWithin24h: isScheduledWithin24h(plain.addedOn, plain.scheduledAt)
  };
}

export async function listCases(req, res, next) {
  try {
    const items = await caseRepository.list(req.query);
    res.json(items.map(enrichCase));
  } catch (error) {
    next(error);
  }
}

export async function createCase(req, res, next) {
  try {
    const item = await caseRepository.create({
      ...req.body,
      calendlyLink: req.body.calendlyLink || '<calendly_link>',
      addedOn: req.body.addedOn || new Date(),
      currentStatus: 'New'
    });

    res.status(201).json(enrichCase(item));
  } catch (error) {
    next(error);
  }
}

export async function updateCase(req, res, next) {
  try {
    const item = await caseRepository.update(req.params.id, req.body);
    if (!item) return res.status(404).json({ message: 'Case not found' });
    res.json(enrichCase(item));
  } catch (error) {
    next(error);
  }
}

export async function applyOutcome(req, res, next) {
  try {
    const { outcome, note } = req.body;
    const existing = await caseRepository.get(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Case not found' });

    const patch = mapOutcomeToUpdate(outcome);

    if (outcome === 'Scheduled with Proof') {
      patch.scheduledAt = new Date();
      patch.proofNote = note || 'Proof verified through submitted confirmation.';
    }

    patch.lastActionAt = new Date();
    patch.nextActionTime = new Date();
    patch.attempts = (existing.attempts || 0) + 1;

    // Compute SLA fields so they get written back to the sheet
    const merged = { ...existing, ...patch };
    const mergedRisk = getSlaRisk(merged.addedOn, merged.currentStatus);
    patch.slaRisk = mergedRisk;
    patch.nextBestAction = getNextBestAction({ ...merged, slaRisk: mergedRisk });

    // auditTrail is kept for mongo/memory; sheets store ignores it gracefully
    patch.auditTrail = [
      ...(existing.auditTrail || []),
      {
        action: `Outcome selected: ${outcome}`,
        by: existing.owner || 'Operator',
        at: new Date(),
        note: note || ''
      }
    ];

    const item = await caseRepository.update(req.params.id, patch);
    res.json(enrichCase(item));
  } catch (error) {
    next(error);
  }
}
