const fs = require('fs');
const path = require('path');

let modelData = null;
const weightsPath = path.join(__dirname, 'emscad_model_weights.json');

try {
  if (fs.existsSync(weightsPath)) {
    modelData = JSON.parse(fs.readFileSync(weightsPath, 'utf8'));
    console.log(`[EMSCAD ML] Loaded ${modelData.weights_count} trained feature weights into memory (Benchmark Acc: ${modelData.accuracy}%).`);
  }
} catch (e) {
  console.error('[EMSCAD ML] Error loading model weights:', e);
}

/**
 * Predicts whether a job description is fraudulent using weights trained on 17,880 EMSCAD postings
 * @param {string} text - The job description or combined text
 * @returns {object} { scamProbability, verdict, isFraud, accuracy, matchedTriggers }
 */
function predictJobScam(text) {
  if (!modelData || !text || typeof text !== 'string') {
    return {
      scamProbability: 50.0,
      verdict: 'UNKNOWN',
      isFraud: false,
      accuracy: 0.0,
      matchedTriggers: []
    };
  }

  // Tokenize words (lowercase alphanumeric)
  const cleanText = text.toLowerCase();
  const tokens = cleanText.match(/[a-z0-9_]+/g) || [];
  if (tokens.length === 0) {
    return {
      scamProbability: 50.0,
      verdict: 'UNKNOWN',
      isFraud: false,
      accuracy: modelData.accuracy,
      matchedTriggers: []
    };
  }

  // Count unigrams and bigrams
  const termCounts = {};
  for (let i = 0; i < tokens.length; i++) {
    const unigram = tokens[i];
    termCounts[unigram] = (termCounts[unigram] || 0) + 1;

    if (i < tokens.length - 1) {
      const bigram = `${tokens[i]} ${tokens[i + 1]}`;
      termCounts[bigram] = (termCounts[bigram] || 0) + 1;
    }
  }

  // Calculate Logit Z = Intercept + sum(weight * sublinear_tf)
  let z = modelData.intercept || 0.0;
  const weights = modelData.weights || {};
  const matchedScamTerms = [];

  for (const [term, count] of Object.entries(termCounts)) {
    if (weights[term] !== undefined) {
      const tf = 1.0 + Math.log(count);
      const termContribution = weights[term] * tf;
      z += termContribution;

      if (weights[term] > 0.5) {
        matchedScamTerms.push({ term, weight: weights[term] });
      }
    }
  }

  // Sigmoid function
  const probability = 1.0 / (1.0 + Math.exp(-z));
  const scamPercentage = Math.min(100.0, Math.max(0.0, Math.round(probability * 10000) / 100));

  // Sort top scam triggers
  matchedScamTerms.sort((a, b) => b.weight - a.weight);

  const verdict = scamPercentage >= 65.0 ? 'FRAUDULENT' : (scamPercentage >= 35.0 ? 'SUSPICIOUS' : 'LEGITIMATE');

  return {
    scamProbability: scamPercentage,
    verdict: verdict,
    isFraud: scamPercentage >= 65.0,
    accuracy: modelData.accuracy,
    f1Score: modelData.f1_score,
    topScamTriggers: matchedScamTerms.slice(0, 5).map(t => t.term)
  };
}

module.exports = {
  predictJobScam
};
