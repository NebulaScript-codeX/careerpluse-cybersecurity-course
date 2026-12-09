import { MongoClient } from 'mongodb';

let client = null;
let database = null;

async function getDb() {
  if (database) return database;
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in backend/.env');
  }
  client = new MongoClient(uri);
  await client.connect();
  database = client.db();
  console.log('Connected to MongoDB:', database.databaseName);
  return database;
}

export const db = {
  async getStudentById(studentId) {
    const conn = await getDb();
    return conn.collection('students').findOne(
      { studentId },
      { projection: { _id: 0 } }
    );
  },

  async getStudentByUsername(username) {
    const conn = await getDb();
    return conn.collection('students').findOne(
      { username },
      { projection: { _id: 0 } }
    );
  },

  async saveStudent(student) {
    const conn = await getDb();
    await conn.collection('students').updateOne(
      { studentId: student.studentId },
      { $set: student },
      { upsert: true }
    );
    return student;
  },

  async getEnrollment(studentId, courseId) {
    const conn = await getDb();
    return conn.collection('enrollments').findOne(
      { studentId, courseId },
      { projection: { _id: 0 } }
    );
  },

  async saveEnrollment(enrollment) {
    const conn = await getDb();
    await conn.collection('enrollments').updateOne(
      { studentId: enrollment.studentId, courseId: enrollment.courseId },
      { $set: enrollment },
      { upsert: true }
    );
    return enrollment;
  },
};
