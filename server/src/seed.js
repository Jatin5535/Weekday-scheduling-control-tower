import dotenv from 'dotenv';
import mongoose from 'mongoose';
import SchedulingCase from './models/SchedulingCase.js';
import { createSampleCases } from './data/sampleCases.js';

dotenv.config();

async function run() {
  if (!process.env.MONGODB_URI) {
    console.log('MONGODB_URI missing. Seed is only needed for MongoDB mode.');
    process.exit(0);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  await SchedulingCase.deleteMany({});
  await SchedulingCase.insertMany(createSampleCases(120));
  console.log('Seeded sample scheduling cases');
  await mongoose.disconnect();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
