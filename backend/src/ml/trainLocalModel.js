const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const natural = require('natural');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const Verification = require('../models/Verification');

const MODEL_FILE_PATH = path.join(__dirname, 'trained_scam_model.json');

const trainModel = async () => {
    try {
        console.log('[SYSTEM] Connecting to Database for Knowledge Distillation...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('[SYSTEM] Connected to MongoDB.');

        console.log('[SYSTEM] Fetching verified AI reports...');
        const verifications = await Verification.find({});

        if (verifications.length === 0) {
            console.log('[SYSTEM] No data found. Cannot train model yet. Run some verifications first.');
            process.exit(0);
        }

        console.log(`[SYSTEM] Found ${verifications.length} reports. Initiating Naive Bayes Classifier Training...`);
        
        // Initialize the NLP Classifier
        const classifier = new natural.BayesClassifier();

        // Feed the data into the classifier
        verifications.forEach((v) => {
            // Combine features into a single document string
            const textToAnalyze = `${v.companyName || ''} ${v.roleTitle || ''} ${v.jobDescription || ''}`.toLowerCase();
            
            if (textToAnalyze.trim() === '') return;

            // Define the class based on the verdict or risk score
            // Safe/Low Risk = "safe", High Risk/Scam = "scam"
            let label = 'safe';
            if (v.riskScore >= 70 || v.verdict === 'High Risk' || v.verdict === 'Likely Scam') {
                label = 'scam';
            }

            classifier.addDocument(textToAnalyze, label);
        });

        console.log('[SYSTEM] Compiling and training the model. This may take a moment...');
        classifier.train();

        console.log('[SYSTEM] Training complete! Saving Local AI Model to disk...');
        
        // Save the trained model to a JSON file
        classifier.save(MODEL_FILE_PATH, (err) => {
            if (err) {
                console.error('[ERROR] Failed to save local model:', err);
                process.exit(1);
            }
            console.log(`[SUCCESS] Local AI Model successfully saved to: ${MODEL_FILE_PATH}`);
            console.log('[SUCCESS] The system is now capable of self-predicting scams without an external API!');
            process.exit(0);
        });

    } catch (err) {
        console.error('[ERROR] Knowledge Distillation Failed:', err);
        process.exit(1);
    }
};

trainModel();
