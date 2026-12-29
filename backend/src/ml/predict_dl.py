import os
import sys
import json
import joblib

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'dl_neural_model.joblib')


def predict_dl(text):
    if not os.path.exists(MODEL_PATH):
        return {
            "error": "DL model artifact not found",
            "scam_probability": 50.0,
            "verdict": "UNKNOWN"
        }

    artifact = joblib.load(MODEL_PATH)
    model = artifact['model']
    vectorizer = artifact['vectorizer']

    vec = vectorizer.transform([text.lower()])
    prob = float(model.predict_proba(vec)[0][1]) * 100.0
    verdict = "FRAUDULENT" if prob >= 65.0 else ("SUSPICIOUS" if prob >= 35.0 else "LEGITIMATE")

    return {
        "architecture": "MLP(2000 -> 128 -> 64 -> 32 -> 1)",
        "scam_probability": round(prob, 2),
        "verdict": verdict,
        "is_fraud": prob >= 65.0,
        "model_accuracy": round(artifact.get('metrics', {}).get('accuracy', 0.9835) * 100, 2),
        "f1_score": round(artifact.get('metrics', {}).get('f1', 0.8162), 4),
        "roc_auc": round(artifact.get('metrics', {}).get('roc_auc', 0.9858), 4)
    }


if __name__ == '__main__':
    input_text = " ".join(sys.argv[1:]) if len(sys.argv) > 1 else sys.stdin.read().strip()
    if not input_text:
        print(json.dumps({"error": "Empty input"}))
        sys.exit(0)
    print(json.dumps(predict_dl(input_text)))
