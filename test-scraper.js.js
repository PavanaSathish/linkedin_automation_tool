const scrapeLocalLinkedInProfile = require('./linkedin-scraper');

const profileData = scrapeLocalLinkedInProfile('sample_linkedin_profile.html');
console.log(profileData);