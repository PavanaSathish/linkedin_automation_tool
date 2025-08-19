// profile-analyzer.js

/**
 * Analyzes LinkedIn profile data and extracts insights.
 * @param {Object} profileData - The scraped profile data
 * @returns {Object} - Analyzed insights
 */
function analyzeProfile(profileData) {
  if (!profileData) return null;

  const { name, headline, summary } = profileData;

  // Extract job title and company from headline
  let jobTitle = '';
  let company = '';
  if (headline.includes(' at ')) {
    [jobTitle, company] = headline.split(' at ');
  }

  // Extract keywords from summary
  const keywords = summary
    .toLowerCase()
    .match(/\b(software|engineer|developer|innovation|efficiency|success)\b/g);

  return {
    name,
    jobTitle: jobTitle.trim(),
    company: company.trim(),
    keywords: keywords ? [...new Set(keywords)] : [],
  };
}

module.exports = analyzeProfile;