require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Role = require('../models/Role');
const Application = require('../models/Application');
const AuditResult = require('../models/AuditResult');
const { productions, actors, roles, applications } = require('./seedData');

const hashUsers = async (users) => Promise.all(
  users.map(async (user) => ({
    ...user,
    email: user.email.toLowerCase(),
    password: await bcrypt.hash(user.password, 10)
  }))
);

const runSeed = async () => {
  await connectDB();

  try {
    await Promise.all([
      AuditResult.deleteMany({}),
      Application.deleteMany({}),
      Role.deleteMany({}),
      User.deleteMany({})
    ]);

    const insertedProductions = await User.insertMany(await hashUsers(productions));
    const insertedActors = await User.insertMany(await hashUsers(actors));

    const productionMap = insertedProductions.reduce((acc, production) => {
      acc[production.email] = production;
      return acc;
    }, {});

    const actorMap = insertedActors.reduce((acc, actor) => {
      acc[actor.email] = actor;
      return acc;
    }, {});

    const rolesToInsert = roles.map((role) => ({
      ...role,
      productionHouse: productionMap[role.productionEmail]._id
    })).map(({ productionEmail, ...role }) => role);

    const insertedRoles = await Role.insertMany(rolesToInsert);

    const roleMap = insertedRoles.reduce((acc, role) => {
      acc[role.title] = role;
      return acc;
    }, {});

    const applicationsToInsert = applications.map((application) => ({
      actor: actorMap[application.actorEmail]._id,
      role: roleMap[application.roleTitle]._id,
      status: application.status,
      coverNote: application.coverNote
    }));

    const insertedApplications = await Application.insertMany(applicationsToInsert);

    console.log('===========================================');
    console.log('  AbhiNeta Seed Complete');
    console.log('===========================================');
    console.log(`  Productions: ${insertedProductions.length}`);
    console.log(`  Actors: ${insertedActors.length}`);
    console.log(`  Roles: ${insertedRoles.length}`);
    console.log(`  Applications: ${insertedApplications.length}`);
    console.log('');
    console.log('  DEMO LOGINS (password: Password123)');
    console.log('  Production: casting@dharma.com');
    console.log('  Production: talent@excel.com');
    console.log('  Production: auditions@phantom.com');
    console.log('  Actor: arjun@actor.com');
    console.log('  Actor: priya@actor.com');
    console.log('  Actor: vikram@actor.com');
    console.log('  Actor: ananya@actor.com');
    console.log('===========================================');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

runSeed();
