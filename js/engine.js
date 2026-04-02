/**
 * Emoko Story Engine
 * Manages story state, branching, and session tracking
 */

class StoryEngine {
  constructor() {
    this.reset();
  }

  reset() {
    this.currentStory = null;
    this.currentCategory = null;
    this.choices = [];        // ['A', 'B', 'A'] etc.
    this.currentPhase = 'opening'; // opening | bridge1 | dp1 | bridge2 | dp2 | bridge3 | dp3 | ending
    this.decisionIndex = 0;   // 0, 1, 2
  }

  loadStory(categoryKey) {
    this.reset();
    this.currentCategory = categoryKey;
    this.currentStory = STORIES[categoryKey];
    this.currentPhase = 'opening';
    return this.currentStory;
  }

  getOpening() {
    return {
      paragraphs: this.currentStory.opening,
      sceneEmoji: this.currentStory.sceneEmojis.opening,
      sceneDesc: this.currentStory.setting
    };
  }

  getCurrentDecisionPoint() {
    const dp = this.currentStory.decisionPoints[this.decisionIndex];
    const dpKeys = ['dp1', 'dp2', 'dp3'];
    return {
      ...dp,
      sceneEmoji: this.currentStory.sceneEmojis[dpKeys[this.decisionIndex]],
      index: this.decisionIndex
    };
  }

  makeChoice(choice) {
    this.choices.push(choice);
    return this.getBridge();
  }

  getBridge() {
    const path = this.choices.join('');
    const bridgeText = this.currentStory.bridges[path];

    // Also return the DP2 shared intro if we're past DP1
    let prelude = null;
    if (this.choices.length === 1) {
      // After DP1 choice, show bridge then DP2 intro
      const dp2 = this.currentStory.decisionPoints[1];
      prelude = dp2.scene;
    } else if (this.choices.length === 2) {
      // After DP2 choice, show bridge then DP3 intro
      const dp3 = this.currentStory.decisionPoints[2];
      prelude = dp3.scene;
    }

    return {
      paragraphs: bridgeText,
      prelude: prelude
    };
  }

  advanceToNextDecision() {
    this.decisionIndex++;
    if (this.decisionIndex >= 3) {
      return 'ending';
    }
    return 'decision';
  }

  getEnding() {
    const path = this.choices.join('');
    const ending = this.currentStory.endings[path];
    const positiveCount = this.choices.filter(c => c === 'A').length;

    let endingType;
    if (positiveCount === 3) endingType = 'positive';
    else if (positiveCount >= 2) endingType = 'neutral';
    else endingType = 'negative';

    const emojiKey = endingType === 'positive' ? 'endingPositive' :
                     endingType === 'neutral' ? 'endingNeutral' : 'endingNegative';

    return {
      ...ending,
      path: path,
      endingType: endingType,
      sceneEmoji: this.currentStory.sceneEmojis[emojiKey]
    };
  }

  getChoiceSummary() {
    return this.choices.map((choice, i) => {
      const dp = this.currentStory.decisionPoints[i];
      return {
        question: dp.question,
        chosen: dp.options[choice],
        choiceLabel: choice,
        isConstructive: choice === 'A'
      };
    });
  }

  getSessionData() {
    const ending = this.getEnding();
    return {
      category: this.currentStory.category,
      storyTitle: this.currentStory.title,
      character: this.currentStory.character,
      choices: this.getChoiceSummary(),
      path: this.choices.join(''),
      endingTone: ending.tone,
      endingType: ending.endingType,
      constructiveCount: this.choices.filter(c => c === 'A').length,
      impulsiveCount: this.choices.filter(c => c === 'B').length
    };
  }
}

/**
 * Session Manager — tracks rounds and generates reports
 */
class SessionManager {
  constructor() {
    this.rounds = [];
    this.maxRounds = 2;
  }

  get currentRound() {
    return this.rounds.length;
  }

  get canPlayAgain() {
    return this.rounds.length < this.maxRounds;
  }

  addRound(sessionData) {
    this.rounds.push({
      ...sessionData,
      timestamp: new Date().toISOString()
    });
  }

  getFullReport() {
    const totalConstructive = this.rounds.reduce((sum, r) => sum + r.constructiveCount, 0);
    const totalImpulsive = this.rounds.reduce((sum, r) => sum + r.impulsiveCount, 0);
    const totalChoices = totalConstructive + totalImpulsive;

    // Behavioral pattern analysis
    let pattern = '';
    let suggestions = [];

    const constructiveRatio = totalConstructive / totalChoices;

    if (constructiveRatio >= 0.8) {
      pattern = 'Your child shows a strong tendency toward constructive emotional responses. They demonstrate empathy, self-regulation, and awareness of others\' feelings.';
      suggestions = [
        'Continue encouraging open conversations about emotions at home.',
        'Praise specific moments when your child handles frustration or surprise well.',
        'Introduce more complex emotional scenarios through books or discussions to build on this strong foundation.'
      ];
    } else if (constructiveRatio >= 0.5) {
      pattern = 'Your child shows a balanced mix of constructive and impulsive responses. This is very normal for their age group and shows they are actively learning to manage emotions.';
      suggestions = [
        'When your child reacts impulsively, gently help them name the emotion they\'re feeling ("It sounds like you felt really frustrated").',
        'Practice "pause and breathe" moments together during calm times so the skill is available during stressful ones.',
        'Celebrate the moments they do choose the constructive path — positive reinforcement is powerful.',
        'Read stories together and discuss what characters might be feeling, to build emotional vocabulary.'
      ];
    } else {
      pattern = 'Your child tends toward impulsive or avoidant responses when facing strong emotions. This is common at this age and presents a valuable opportunity for growth with gentle guidance.';
      suggestions = [
        'Model emotional regulation out loud: "I\'m feeling frustrated right now, so I\'m going to take a deep breath before I respond."',
        'Create a safe "feelings corner" at home where your child can go to process emotions without judgment.',
        'Avoid labeling reactions as "good" or "bad" — instead, talk about what happened next and how it felt.',
        'Consider role-playing scenarios together: "What could we do differently next time?"',
        'Be patient — emotional regulation is a skill that develops gradually, and your awareness is already a huge step.'
      ];
    }

    // Per-category insights
    const categoryInsights = this.rounds.map(round => {
      const emotionName = round.category.toLowerCase();
      const constructive = round.constructiveCount;

      let insight = '';
      if (constructive === 3) {
        insight = `In the ${emotionName} scenario, your child consistently chose constructive responses, showing strong emotional awareness for this emotion.`;
      } else if (constructive === 2) {
        insight = `In the ${emotionName} scenario, your child mostly chose constructive responses but had one impulsive moment — this is very natural and shows they are learning.`;
      } else if (constructive === 1) {
        insight = `In the ${emotionName} scenario, your child leaned toward impulsive responses. This emotion may be one where they need extra support and practice.`;
      } else {
        insight = `In the ${emotionName} scenario, your child chose avoidant or impulsive responses throughout. This is an area where gentle, non-judgmental conversations about feelings could help.`;
      }

      return {
        category: round.category,
        storyTitle: round.storyTitle,
        character: round.character,
        choices: round.choices,
        endingTone: round.endingTone,
        insight: insight,
        constructiveCount: constructive,
        impulsiveCount: round.impulsiveCount
      };
    });

    return {
      totalRounds: this.rounds.length,
      totalConstructive: totalConstructive,
      totalImpulsive: totalImpulsive,
      constructiveRatio: constructiveRatio,
      pattern: pattern,
      suggestions: suggestions,
      categoryInsights: categoryInsights,
      timestamp: new Date().toLocaleString()
    };
  }

  reset() {
    this.rounds = [];
  }
}
