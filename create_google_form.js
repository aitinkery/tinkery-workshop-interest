// ================================================
// AI Tinkery — Workshop Interest Form (Google Form)
// ================================================
// HOW TO USE:
// 1. Go to https://script.google.com
// 2. Create a new project
// 3. Paste this entire script
// 4. Click Run ▶️ (authorize when prompted)
// 5. Check the Execution Log for your form URL
// ================================================

function createWorkshopInterestForm() {
  var form = FormApp.create('AI Tinkery — What Do You Want to Learn?');

  form.setDescription(
    'Help us plan workshops that matter to you!\n\n' +
    'The AI Tinkery at Stanford is designing hands-on workshops for the Stanford community. ' +
    'Tell us what topics excite you and how you\'d like to participate.\n\n' +
    '🔒 This form is anonymous — no names or emails are collected.'
  );

  form.setConfirmationMessage(
    'Thanks for sharing! 🎉\n\n' +
    'Your input helps us build workshops that actually matter to the Stanford community. ' +
    'Keep an eye on the AI Tinkery for upcoming events!\n\n' +
    '— The AI Tinkery Team'
  );

  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);

  // === SECTION 1: About You ===
  form.addSectionHeaderItem()
    .setTitle('About You')
    .setHelpText('Just enough context to help us plan — no identifying info collected.');

  form.addMultipleChoiceItem()
    .setTitle('Stanford Affiliation')
    .setChoiceValues([
      'Graduate School of Education (GSE)',
      'School of Engineering',
      'School of Humanities & Sciences',
      'School of Medicine',
      'Stanford Law School',
      'Graduate School of Business (GSB)',
      'Stanford Doerr School of Sustainability',
      'd.school (Hasso Plattner Institute of Design)',
      'Stanford Accelerator for Learning (SAL)',
      'Stanford HAI',
      'Stanford Libraries',
      'IT Services / Administrative',
      'Other Stanford Unit'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Your Role')
    .setChoiceValues([
      'Undergraduate Student',
      'Graduate Student (Masters)',
      'Graduate Student (PhD)',
      'Postdoc / Research Associate',
      'Faculty',
      'Staff',
      'Other'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Your experience level with AI tools')
    .setChoiceValues([
      '🌱 Beginner — curious but haven\'t used much',
      '🔧 Intermediate — use ChatGPT/Claude regularly',
      '⚡ Advanced — build with AI APIs and tools',
      '🧠 Expert — research or develop AI systems'
    ])
    .setRequired(false);

  // === SECTION 2: Workshop Topics ===
  form.addSectionHeaderItem()
    .setTitle('Workshop Topics')
    .setHelpText('Select all the topics that interest you — pick as many as you want!');

  form.addCheckboxItem()
    .setTitle('Which workshop topics are you interested in?')
    .setChoiceValues([
      '💻 Vibe Coding — Build apps by describing what you want, no coding required',
      '⚡ Integrating AI Into Your Workflow — Practical ways to use AI in daily work and research',
      '🎨 Creativity + AI — Image generation, music, writing, and creative exploration',
      '🤖 How to Create an AI Agent — Build autonomous agents that work on your behalf',
      '🧩 AI + Design Thinking — Use AI as a partner in the design thinking process',
      '🌿 Environmentally Friendly AI — Sustainable prompting, green AI, and environmental impact',
      '🔬 AI for Research — Literature reviews, data analysis, and research workflows',
      '⚖️ AI Ethics & Bias — Critical perspectives on fairness, bias, and responsible use',
      '📚 AI for Teaching & Learning — Using AI to enhance instruction, assessment, and feedback',
      '💬 Prompt Engineering — Master the art of getting great outputs from AI models',
      '🖼️ AI Image & Video Generation — Create visuals and video with AI tools',
      '🎵 AI Music & Audio — Generate music, podcasts, and audio with AI',
      '🔌 Building with APIs — Connect AI services to your own projects and tools',
      '📊 Data Analysis with AI — Use AI to clean, analyze, and visualize data',
      '🔩 AI + Physical Computing — Robotics, sensors, and AI in the physical world',
      '🛡️ AI Safety & Alignment — Understanding the challenges of keeping AI safe and aligned'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Suggest other workshop topics you\'d love to see')
    .setRequired(false)
    .setHelpText('One per line — we read every suggestion!');

  // === SECTION 3: Preferences ===
  form.addSectionHeaderItem()
    .setTitle('Preferences')
    .setHelpText('Help us schedule workshops that work for you.');

  form.addMultipleChoiceItem()
    .setTitle('Preferred workshop format')
    .setChoiceValues([
      '⚡ Short session (1 hour)',
      '🔧 Half-day deep dive (2-3 hours)',
      '📚 Multi-session series (weekly)',
      '🏠 Drop-in open lab hours',
      'No preference'
    ])
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Best time for you')
    .setChoiceValues([
      'Weekday morning (9am-12pm)',
      'Weekday afternoon (1pm-5pm)',
      'Weekday evening (5pm-7pm)',
      'Weekend',
      'No preference'
    ])
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Anything else?')
    .setRequired(false)
    .setHelpText('Ideas, questions, accessibility needs, or anything else you want us to know.');

  // Log the form URL
  Logger.log('✅ Form created successfully!');
  Logger.log('📝 Edit URL: ' + form.getEditUrl());
  Logger.log('📤 Share URL: ' + form.getPublishedUrl());

  try {
    Logger.log('🔗 Short URL: ' + form.shortenFormUrl(form.getPublishedUrl()));
  } catch (e) {
    Logger.log('(Short URL not available)');
  }
}
