// test-analyzer.js

const scrapeLocalLinkedInProfile = require('./linkedin-scraper');
const analyzeProfile = require('./profile-analyzer');

const profileData = scrapeLocalLinkedInProfile('sample_linkedin_profile.html');
const insights = analyzeProfile(profileData);

console.log('Scraped Profile:', profileData);
console.log('Analyzed Insights:', insights);
