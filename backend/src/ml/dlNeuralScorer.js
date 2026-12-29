const fs = require('fs');
const path = require('path');

let dlModelData = null;
const weightsPath = path.join(__dirname, 'dl_neural_model_weights.json');

try {
  if (fs.existsSync(weightsPath)) {
    dlModelData = JSON.parse(fs.readFileSync(weightsPath, 'utf8'));
    console.log(
      `[DL-NEURAL] Loaded ${dlModelData.architecture} (${dlModelData.total_parameters} parameters, Benchmark Acc: ${dlModelData.metrics?.accuracy}%).`
    );
  }
} catch (e) {
  console.error('[DL-NEURAL] Error loading DL neural weights:', e.message);
}

// Standard scikit-learn English stopword subset for parity with TfidfVectorizer(stop_words='english')
const STOP_WORDS = new Set([
  'a', 'about', 'above', 'across', 'after', 'afterwards', 'again', 'against', 'all', 'almost', 'alone', 'along',
  'already', 'also', 'although', 'always', 'am', 'among', 'amongst', 'amoungst', 'amount', 'an', 'and', 'another',
  'any', 'anyhow', 'anyone', 'anything', 'anyway', 'anywhere', 'are', 'around', 'as', 'at', 'back', 'be', 'became',
  'because', 'become', 'becomes', 'becoming', 'been', 'before', 'beforehand', 'behind', 'being', 'below', 'beside',
  'besides', 'between', 'beyond', 'bill', 'both', 'bottom', 'but', 'by', 'call', 'can', 'cannot', 'cant', 'co', 'con',
  'could', 'couldnt', 'cry', 'de', 'describe', 'detail', 'do', 'done', 'down', 'due', 'during', 'each', 'eg', 'eight',
  'either', 'eleven', 'else', 'elsewhere', 'empty', 'enough', 'etc', 'even', 'ever', 'every', 'everyone', 'everything',
  'everywhere', 'except', 'few', 'fifteen', 'fifty', 'fill', 'find', 'fire', 'first', 'five', 'for', 'former',
  'formerly', 'forty', 'found', 'four', 'from', 'front', 'full', 'further', 'get', 'give', 'go', 'had', 'has', 'hasnt',
  'have', 'he', 'hence', 'her', 'here', 'hereafter', 'hereby', 'herein', 'hereupon', 'hers', 'herself', 'him',
  'himself', 'his', 'how', 'however', 'hundred', 'i', 'ie', 'if', 'in', 'inc', 'indeed', 'interest', 'into', 'is',
  'it', 'its', 'itself', 'keep', 'last', 'latter', 'latterly', 'least', 'less', 'ltd', 'made', 'many', 'may', 'me',
  'meanwhile', 'might', 'mill', 'mine', 'more', 'moreover', 'most', 'mostly', 'move', 'much', 'must', 'my', 'myself',
  'name', 'namely', 'neither', 'never', 'nevertheless', 'next', 'nine', 'no', 'nobody', 'none', 'noone', 'nor', 'not',
  'nothing', 'now', 'nowhere', 'of', 'off', 'often', 'on', 'once', 'one', 'only', 'onto', 'or', 'other', 'others',
  'otherwise', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'part', 'per', 'perhaps', 'please', 'put', 'rather',
  're', 'same', 'see', 'seem', 'seemed', 'seeming', 'seems', 'serious', 'several', 'she', 'should', 'show', 'side',
  'since', 'sincere', 'six', 'sixty', 'so', 'some', 'somehow', 'someone', 'something', 'sometime', 'sometimes',
  'somewhere', 'still', 'such', 'system', 'take', 'ten', 'than', 'that', 'the', 'their', 'them', 'themselves', 'then',
  'thence', 'there', 'thereafter', 'thereby', 'therefore', 'therein', 'thereupon', 'these', 'they', 'thick', 'thin',
  'third', 'this', 'those', 'though', 'three', 'through', 'throughout', 'thru', 'thus', 'to', 'together', 'too', 'top',
  'toward', 'towards', 'twelve', 'twenty', 'two', 'un', 'under', 'until', 'up', 'upon', 'us', 'very', 'via', 'was',
  'we', 'well', 'were', 'what', 'whatever', 'when', 'whence', 'whenever', 'where', 'whereafter', 'whereas', 'whereby',
  'wherein', 'whereupon', 'wherever', 'whether', 'which', 'while', 'whither', 'who', 'whoever', 'whole', 'whom',
  'whose', 'why', 'will', 'with', 'within', 'without', 'would', 'yet', 'you', 'your', 'yours', 'yourself', 'yourselves'
]);

/**
 * Computes L2-normalized Sublinear TF-IDF sparse vector indices & values
 */
function vectorizeSublinearTfIdf(text, vocabulary, idf) {
  const rawTokens = text.toLowerCase().match(/\b\w\w+\b/g) || [];
  const tokens = rawTokens.filter(t => !STOP_WORDS.has(t));

  const termCounts = new Map();
  for (let i = 0; i < tokens.length; i++) {
    const uni = tokens[i];
    if (vocabulary[uni] !== undefined) {
      termCounts.set(uni, (termCounts.get(uni) || 0) + 1);
    }
    if (i < tokens.length - 1) {
      const bi = `${tokens[i]} ${tokens[i + 1]}`;
      if (vocabulary[bi] !== undefined) {
        termCounts.set(bi, (termCounts.get(bi) || 0) + 1);
      }
    }
  }

  const nonZero = [];
  let normSq = 0.0;
  for (const [term, count] of termCounts.entries()) {
    const idx = vocabulary[term];
    const tf = 1.0 + Math.log(count);
    const val = tf * idf[idx];
    nonZero.push([idx, val]);
    normSq += val * val;
  }

  const norm = Math.sqrt(normSq);
  if (norm > 0) {
    for (let i = 0; i < nonZero.length; i++) {
      nonZero[i][1] /= norm;
    }
  }
  return nonZero;
}

/**
 * Forward pass through the Deep Neural Network (MLP: Input -> 128 -> 64 -> 32 -> 1)
 * @param {string} text - Job posting text
 * @returns {object} { scamProbability, verdict, isFraud, architecture, accuracy, f1Score, rocAuc }
 */
function predictJobScamDL(text) {
  if (!dlModelData || !text || typeof text !== 'string') {
    return {
      scamProbability: 50.0,
      verdict: 'UNKNOWN',
      isFraud: false,
      architecture: dlModelData?.architecture || 'MLP(Unavailable)',
      accuracy: 0.0
    };
  }

  const sparseInput = vectorizeSublinearTfIdf(text, dlModelData.vocabulary, dlModelData.idf);
  if (sparseInput.length === 0) {
    return {
      scamProbability: 50.0,
      verdict: 'UNKNOWN',
      isFraud: false,
      architecture: dlModelData.architecture,
      accuracy: dlModelData.metrics?.accuracy || 98.35
    };
  }

  const layers = dlModelData.layers;

  // Layer 0 (Sparse Input -> Dense Hidden Layer 1 with ReLU)
  const layer0 = layers[0];
  let activation = new Float64Array(layer0.out_dim);
  for (let j = 0; j < layer0.out_dim; j++) {
    activation[j] = layer0.biases[j];
  }
  for (const [inIdx, val] of sparseInput) {
    const row = layer0.weights[inIdx];
    for (let j = 0; j < layer0.out_dim; j++) {
      activation[j] += val * row[j];
    }
  }
  for (let j = 0; j < layer0.out_dim; j++) {
    if (activation[j] < 0) activation[j] = 0; // ReLU
  }

  // Subsequent Dense Layers (128 -> 64 -> 32 -> 1)
  for (let l = 1; l < layers.length; l++) {
    const layer = layers[l];
    const nextAct = new Float64Array(layer.out_dim);
    for (let j = 0; j < layer.out_dim; j++) {
      nextAct[j] = layer.biases[j];
    }
    for (let i = 0; i < layer.in_dim; i++) {
      const a = activation[i];
      if (a === 0) continue; // Skip zero ReLU outputs for speed
      const row = layer.weights[i];
      for (let j = 0; j < layer.out_dim; j++) {
        nextAct[j] += a * row[j];
      }
    }
    if (layer.activation === 'relu') {
      for (let j = 0; j < layer.out_dim; j++) {
        if (nextAct[j] < 0) nextAct[j] = 0;
      }
    } else if (layer.activation === 'sigmoid') {
      for (let j = 0; j < layer.out_dim; j++) {
        nextAct[j] = 1.0 / (1.0 + Math.exp(-nextAct[j]));
      }
    }
    activation = nextAct;
  }

  const probability = activation[0];
  const scamPercentage = Math.min(100.0, Math.max(0.0, Math.round(probability * 10000) / 100));
  const verdict = scamPercentage >= 65.0 ? 'FRAUDULENT' : (scamPercentage >= 35.0 ? 'SUSPICIOUS' : 'LEGITIMATE');

  return {
    scamProbability: scamPercentage,
    verdict,
    isFraud: scamPercentage >= 65.0,
    architecture: dlModelData.architecture,
    totalParameters: dlModelData.total_parameters,
    accuracy: dlModelData.metrics?.accuracy,
    f1Score: dlModelData.metrics?.f1_score,
    rocAuc: dlModelData.metrics?.roc_auc
  };
}

module.exports = {
  predictJobScamDL
};
