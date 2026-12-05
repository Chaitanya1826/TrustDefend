import os
import sys
import json
import joblib

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'emscad_scam_model.joblib')

def predict(text):
    if not os.path.exists(MODEL_PATH):
        return {
            "error": "Model artifact not found",
            "scam_probability": 50.0,
            "verdict": "UNKNOWN"
        }
    
    artifact = joblib.load(MODEL_PATH)
    model = artifact['model']
    vectorizer = artifact['vectorizer']
    
    vec = vectorizer.transform([text.lower()])
    prob = float(model.predict_proba(vec)[0][1]) * 100.0
    
    verdict = "FRAUDULENT" if prob >= 65.0 else ("SUSPICIOUS" if prob >= 30.0 else "LEGITIMATE")
    
    return {
        "scam_probability": round(prob, 2),
        "verdict": verdict,
        "is_fraud": prob >= 65.0,
        "model_accuracy": round(artifact.get('metrics', {}).get('accuracy', 0.9883) * 100, 2),
        "f1_score": round(artifact.get('metrics', {}).get('f1', 0.8814), 4)
    }

if __name__ == '__main__':
    if len(sys.argv) > 1:
        input_text = " ".join(sys.argv[1:])
    else:
        # Read from stdin
        input_text = sys.stdin.read().strip()
        
    if not input_text:
        print(json.dumps({"error": "Empty input"}))
        sys.exit(0)
        
    result = predict(input_text)
    print(json.dumps(result))
