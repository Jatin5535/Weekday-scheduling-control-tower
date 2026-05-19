import { createSampleCases } from '../data/sampleCases.js';

let cases = createSampleCases(80).map((item, index) => ({
  ...item,
  _id: `demo-${index + 1}`,
  createdAt: new Date(),
  updatedAt: new Date(),
  auditTrail: []
}));

export const memoryStore = {
  async list(query = {}) {
    let result = [...cases];

    if (query.owner) result = result.filter((item) => item.owner === query.owner);
    if (query.exception === 'true') result = result.filter((item) => item.exceptionFlag);
    if (query.status) result = result.filter((item) => item.currentStatus === query.status);
    if (query.search) {
      const s = query.search.toLowerCase();
      result = result.filter(
        (item) =>
          item.company.toLowerCase().includes(s) ||
          item.candidate.toLowerCase().includes(s) ||
          item.round.toLowerCase().includes(s)
      );
    }

    return result;
  },

  async get(id) {
    return cases.find((item) => item._id === id);
  },

  async create(payload) {
    const item = {
      ...payload,
      _id: `demo-${Date.now()}`,
      requestId: cases.length + 1,
      owner: payload.owner || (cases.length % 2 === 0 ? 'Ram' : 'Shyam'),
      addedOn: payload.addedOn ? new Date(payload.addedOn) : new Date(),
      currentStatus: payload.currentStatus || 'New',
      proofStatus: payload.proofStatus || 'Not Required Yet',
      proofType: payload.proofType || 'Not Available',
      exceptionFlag: false,
      attempts: 0,
      auditTrail: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    cases.unshift(item);
    return item;
  },

  async update(id, patch) {
    const index = cases.findIndex((item) => item._id === id);
    if (index === -1) return null;
    cases[index] = { ...cases[index], ...patch, updatedAt: new Date() };
    return cases[index];
  }
};
