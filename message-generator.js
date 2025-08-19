// message-generator.js

/**
 * Generates a personalized message based on profile insights.
 * @param {Object} insights - Analyzed profile insights
 * @returns {string} - Personalized message
 */
function generateMessage(insights) {
  if (!insights) return 'No insights available to generate message.';

  const { name, jobTitle, company, keywords } = insights;

  // Basic message templates
  const templates = {
    connection: `Hi ${name}, I came across your profile and was impressed by your work as a ${jobTitle} at ${company}. I'd love to connect and learn more about your experience.`,
    followUp: `Hi ${name}, just following up on my previous message. Your background in ${keywords.join(', ')} really aligns with some exciting projects I'm working on. Let's connect!`,
  };

  // Choose template based on available data
  const message = keywords.length > 2 ? templates.followUp : templates.connection;

  return message;
}

module.exports = generateMessage;