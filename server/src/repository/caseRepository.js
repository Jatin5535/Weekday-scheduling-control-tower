import SchedulingCase from '../models/SchedulingCase.js';
import { memoryStore } from '../store/memoryStore.js';
import { googleSheetsStore } from '../store/googleSheetsStore.js';

let mode = 'memory'; // 'memory' | 'mongo' | 'sheets'

export function setRepositoryMode(m) {
  mode = m;
  console.log(`  Repository mode: ${mode}`);
}

function store() {
  if (mode === 'sheets') return googleSheetsStore;
  if (mode === 'mongo') return null; // handled below via Mongoose directly
  return memoryStore;
}

export const caseRepository = {
  async list(query = {}) {
    if (mode === 'mongo') {
      const filter = {};
      if (query.owner) filter.owner = query.owner;
      if (query.exception === 'true') filter.exceptionFlag = true;
      if (query.status) filter.currentStatus = query.status;
      if (query.search) {
        filter.$or = [
          { company: new RegExp(query.search, 'i') },
          { candidate: new RegExp(query.search, 'i') },
          { round: new RegExp(query.search, 'i') }
        ];
      }
      return SchedulingCase.find(filter).sort({ addedOn: 1 });
    }
    return store().list(query);
  },

  async get(id) {
    if (mode === 'mongo') return SchedulingCase.findById(id);
    return store().get(id);
  },

  async create(payload) {
    if (mode === 'mongo') return SchedulingCase.create(payload);
    return store().create(payload);
  },

  async update(id, patch) {
    if (mode === 'mongo') return SchedulingCase.findByIdAndUpdate(id, patch, { new: true });
    return store().update(id, patch);
  }
};
