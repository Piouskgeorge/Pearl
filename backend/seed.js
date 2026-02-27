/**
 * Seed script — populates MongoDB with the existing team members.
 * Run: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const TeamMember = require('./models/TeamMember');

const members = [
    {
        name: 'Pious K George',
        role: 'Cybersecurity & DevOps',
        image: '',      // replace with actual image URL once uploaded
        objectPosition: 'center 5%',
        linkedin: 'https://www.linkedin.com/in/pious-george',
        order: 0
    },
    {
        name: 'Krishna Paresh Raichura',
        role: 'AI Developer & lead',
        image: '',
        objectPosition: 'center 25%',
        linkedin: 'https://www.linkedin.com/in/krishna-raichura',
        order: 1
    },
    {
        name: 'RubinKumar K',
        role: 'Full Stack Developer',
        image: '',
        objectPosition: 'center 5%',
        linkedin: 'https://www.linkedin.com/in/rubin-kumar-k-78628020a',
        order: 2
    },
    {
        name: 'Kavin Kannan T',
        role: 'Devops & Sales',
        image: '',
        objectPosition: 'center 15%',
        linkedin: 'https://www.linkedin.com/in/kavin-kannan-88110a2ba',
        order: 3
    },
    {
        name: 'Bhoopesh A G',
        role: 'UI/UX Designer',
        image: '',
        objectPosition: 'center 15%',
        linkedin: 'https://www.linkedin.com/in/bhoopesh-ag',
        order: 4
    }
];

(async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await TeamMember.deleteMany({});
    const inserted = await TeamMember.insertMany(members);
    console.log(`Seeded ${inserted.length} team members`);

    await mongoose.disconnect();
    process.exit(0);
})();
