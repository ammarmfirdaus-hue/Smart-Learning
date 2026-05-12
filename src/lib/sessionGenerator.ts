import { Goal, RoadmapStep } from './mockData';

export function getSessionContent(step: RoadmapStep, goal: Goal, grade: string) {
  const num = parseInt(grade.replace(/\D/g, '')) || 7;
  let level = 'teen';
  if (num <= 6) level = 'young';
  if (num >= 10) level = 'older';

  let content = {
    category: goal.category,
    introTitle: step.title,
    introText: level === 'young' 
      ? `Let's have some fun learning about ${step.title}! It's going to be awesome.`
      : level === 'older'
      ? `Prepare to dive deep into ${step.title}. Let's master these concepts.`
      : `Ready to learn about ${step.title}? Let's get started!`,
    conceptText: level === 'young'
      ? `Today we are exploring **${step.title}**. Think of it like a new puzzle piece. Once you understand this, everything else makes more sense!`
      : level === 'older'
      ? `In this session, we'll dive deep into the mechanics of **${step.title}**. Mastery of this concept is essential for advanced ${goal.subject} applications.`
      : `In this session, we'll explore the core concepts of **${step.title}**. Understanding how these ideas connect is crucial for your overall progress in ${goal.subject}.`,
    conceptQuote: level === 'young'
      ? `"Learning is a treasure that will follow its owner everywhere."`
      : `"The beautiful thing about learning is that nobody can take it away from you." - B.B. King`,
    challengeQuestion: `What is the main purpose of studying ${step.title}?`,
    challengeOptions: [
      `To understand the core concepts and apply them.`,
      `To just memorize facts without meaning.`,
      `To skip the basics and guess the answers.`
    ],
    correctAnswerIndex: 0,
    feedbackCorrect: level === 'young' 
      ? `Super smart! You got it right.`
      : `Excellent! You understand the core objective perfectly.`,
    feedbackIncorrect: level === 'young'
      ? `Not quite! Remember, we want to understand things, not just guess.`
      : `Good try, but the best approach is to focus on understanding and applying core concepts.`,
    uiAccent: 'default'
  };

  if (goal.category === 'math') {
    content.uiAccent = 'math';
    content.challengeQuestion = `If you have to solve a logic puzzle for ${step.title}, what is the most logical first step?`;
    content.challengeOptions = [
      `Break the problem into smaller numeric parts.`,
      `Guess the highest number available.`,
      `Wait for someone to give you the answer.`
    ];
    if (level === 'young') {
      content.introText = `Time for some Math magic! Let's conquer ${step.title} together.`;
      content.conceptText = `Math is like solving a fun mystery. Today, our mystery is **${step.title}**. If we follow the rules of logic, we can find the exact right answer every time!`;
    }
  } else if (goal.category === 'language') {
    content.uiAccent = 'language';
    content.challengeQuestion = `Which of these best describes a "synonym" for understanding ${step.title}?`;
    content.challengeOptions = [
      `A word that means nearly the same thing.`,
      `A word that sounds like a bell.`,
      `A word that is written backwards.`
    ];
    if (level === 'young') {
      content.introText = `Let's play with words! Get ready for ${step.title}.`;
      content.conceptText = `Words are powerful tools! By mastering **${step.title}**, you are upgrading your superpower to share stories and ideas with the world.`;
    }
  } else if (goal.category === 'science') {
    content.uiAccent = 'science';
    content.challengeQuestion = `In the exploration of ${step.title}, which of these is considered a scientific fact?`;
    content.challengeOptions = [
      `Observations must be repeatable and evidence-based.`,
      `Scientific facts are based on personal opinions.`,
      `Facts only exist if you believe in them.`
    ];
    if (level === 'young') {
      content.introText = `Put on your lab coat! We're investigating ${step.title}.`;
      content.conceptText = `Science is all about asking "Why?". Today we are exploring **${step.title}** to discover the amazing secrets of how our world functions!`;
    }
  } else if (goal.category === 'tech') {
    content.uiAccent = 'tech';
    content.challengeQuestion = `When structuring a sequence for ${step.title}, which order is most efficient?`;
    content.challengeOptions = [
      `Input -> Processing -> Output`,
      `Output -> Input -> Processing`,
      `Processing -> Output -> Input`
    ];
    if (level === 'young') {
      content.introText = `Ready to speak the computer's language? Let's tackle ${step.title}.`;
      content.conceptText = `Computers are super smart, but they need us to give them instructions. By learning **${step.title}**, you are learning how to be the boss of the computer!`;
    }
  }

  return content;
}
