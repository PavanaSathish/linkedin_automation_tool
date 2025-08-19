// linkedin-scraper.js

const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

function scrapeLocalLinkedInProfile(filePath) {
  try {
    const fullPath = path.resolve(filePath);
    const html = fs.readFileSync(fullPath, 'utf-8');
    const $ = cheerio.load(html);

    const name = $('h1.text-heading-xlarge').text().trim();
    const headline = $('div.text-body-medium.break-words').first().text().trim();
    const summary = $('section.pv-about-section').text().trim();

    return {
      name,
      headline,
      summary,
    };
  } catch (error) {
    console.error('Error reading or parsing file:', error.message);
    return null;
  }
}

module.exports = scrapeLocalLinkedInProfile;