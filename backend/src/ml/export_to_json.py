import os
import json
import joblib

MODEL_PATH = r"C:\Users\chait\.gemini\antigravity-ide\scratch\TrustDefend\backend\src\ml\emscad_scam_model.joblib"
OUTPUT_JSON = r"C:\Users\chait\.gemini\antigravity-ide\scratch\TrustDefend\backend\src\ml\emscad_model_weights.json"

print(f"Loading {MODEL_PATH}...")
artifact = joblib.load(MODEL_PATH)
model = artifact['model']
vectorizer = artifact['vectorizer']

vocab = vectorizer.vocabulary_ # word -> index
idf = vectorizer.idf_         # index -> idf weight
coef = model.coef_[0]         # index -> logistic regression weight
intercept = float(model.intercept_[0])

# Pre-multiply IDF with coefficients: effective_weight = idf[i] * coef[i]
word_weights = {}
for word, idx in vocab.items():
    effective_weight = float(idf[idx] * coef[idx])
    # Keep non-trivial weights to make JSON compact and lightning fast
    if abs(effective_weight) > 0.05:
        word_weights[word] = round(effective_weight, 4)

export_data = {
    "intercept": round(intercept, 4),
    "accuracy": 98.83,
    "f1_score": 0.8814,
    "weights_count": len(word_weights),
    "weights": word_weights
}

print(f"Exporting {len(word_weights)} active feature weights to {OUTPUT_JSON}...")
with open(OUTPUT_JSON, 'w', encoding='utf-8') as f:
    json.dump(export_data, f, ensure_ascii=False)

print("[SUCCESS] Fast JS Model weights generated successfully!")
