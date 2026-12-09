import 'dotenv/config';
import mongoose from 'mongoose';
import { CourseProgress } from '../models/CourseProgress.js';
import { XPTransaction } from '../models/XPTransaction.js';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/careerplus';
await mongoose.connect(uri);

const m24Del = await XPTransaction.deleteMany({ sourceType: 'lesson', sourceId: /^cs-m24-/ });
const progresses = await CourseProgress.find({});
let updated = 0;

for (const p of progresses) {
  const cleanLessons = (p.completedLessons || []).filter((id) => !id.startsWith('cs-m24-'));
  const cleanModules = (p.completedModules || []).filter((m) => m !== '24');

  for (const lid of cleanLessons) {
    await XPTransaction.findOneAndUpdate(
      { studentId: p.studentId, sourceType: 'lesson', sourceId: lid },
      {
        $setOnInsert: {
          userId: p.userId,
          studentId: p.studentId,
          courseId: p.courseId,
          sourceType: 'lesson',
          sourceId: lid,
          amount: 150,
          description: `Reconciled lesson ${lid}`,
        },
      },
      { upsert: true }
    );
  }

  const agg = await XPTransaction.aggregate([
    { $match: { studentId: p.studentId } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);
  const totalXp = agg[0]?.total || 0;

  p.completedLessons = cleanLessons;
  p.completedModules = cleanModules;
  p.totalXp = totalXp;
  await p.save();
  updated++;
}

console.log(`Reconciled ${updated} records; removed M24 tx: ${m24Del.deletedCount}`);
await mongoose.disconnect();
