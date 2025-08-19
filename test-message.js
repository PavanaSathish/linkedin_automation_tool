// test-message.js

const scrapeLocalLinkedInProfile = require('./linkedin-scraper');
const analyzeProfile = require('./profile-analyzer');
const generateMessage = require('./message-generator');

const profileData = scrapeLocalLinkedInProfile('sample_linkedin_profile.html');
const insights = analyzeProfile(profileData);
const message = generateMessage(insights);

console.log('Generated Message:\n', message);
