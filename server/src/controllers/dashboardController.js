import { caseRepository } from '../repository/caseRepository.js';
import { getSlaRisk, isControllable, isScheduledWithin24h } from '../utils/sla.js';

export async function getDashboard(req, res, next) {
  try {
    const cases = await caseRepository.list({});
    const total = cases.length;

    const enriched = cases.map((item) => {
      const plain = item.toObject ? item.toObject() : item;
      return {
        ...plain,
        slaRisk: getSlaRisk(plain.addedOn, plain.currentStatus),
        controllableSla: isControllable(plain.finalReasonCode),
        scheduledWithin24h: isScheduledWithin24h(plain.addedOn, plain.scheduledAt)
      };
    });

    const scheduledWithin24h = enriched.filter((item) => item.scheduledWithin24h).length;
    const controllable = enriched.filter((item) => item.controllableSla).length;
    const controllableScheduled = enriched.filter((item) => item.controllableSla && item.scheduledWithin24h).length;

    const byRisk = enriched.reduce((acc, item) => {
      acc[item.slaRisk] = (acc[item.slaRisk] || 0) + 1;
      return acc;
    }, {});

    const byOwner = enriched.reduce((acc, item) => {
      acc[item.owner] = (acc[item.owner] || 0) + 1;
      return acc;
    }, {});

    res.json({
      total,
      scheduledWithin24h,
      grossSla: total ? Math.round((scheduledWithin24h / total) * 1000) / 10 : 0,
      controllableSla: controllable ? Math.round((controllableScheduled / controllable) * 1000) / 10 : 0,
      exceptions: enriched.filter((item) => item.exceptionFlag || ['Red', 'Black'].includes(item.slaRisk)).length,
      verificationPending: enriched.filter((item) => item.currentStatus === 'Verification Pending').length,
      byRisk,
      byOwner
    });
  } catch (error) {
    next(error);
  }
}
