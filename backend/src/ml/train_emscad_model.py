import os
import sys
import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score, f1_score, roc_auc_score

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CSV_PATH = os.path.join(BASE_DIR, 'fake_job_postings.csv')
MODEL_SAVE_PATH = os.path.join(os.path.dirname(__file__), 'emscad_scam_model.joblib')

def train_emscad():
    print(f"[ML-SYSTEM] Loading EMSCAD dataset from: {CSV_PATH}")
    if not os.path.exists(CSV_PATH):
        print(f"[ERROR] CSV not found at {CSV_PATH}")
        sys.exit(1)
        
    df = pd.read_csv(CSV_PATH)
    print(f"[ML-SYSTEM] Total records loaded: {len(df)}")
    
    # Target distribution
    fraud_count = df['fraudulent'].sum()
    legit_count = len(df) - fraud_count
    print(f"[ML-SYSTEM] Legitimate jobs: {legit_count}, Fraudulent jobs: {fraud_count} (Fraud ratio: {fraud_count/len(df):.2%})")

    # Combine text attributes into single contextual text column
    # Same strategy as Paper 5 (Varshitha) and Paper 7 (Fraud-BERT)
    print("[ML-SYSTEM] Concatenating textual attributes (Title, Company Profile, Description, Requirements)...")
    text_fields = ['title', 'company_profile', 'description', 'requirements', 'benefits']
    for field in text_fields:
        if field in df.columns:
            df[field] = df[field].fillna('').astype(str)
            
    df['combined_text'] = (
        df['title'] + " " + 
        df['company_profile'] + " " + 
        df['description'] + " " + 
        df['requirements'] + " " + 
        df['benefits']
    ).str.lower()

    X = df['combined_text']
    y = df['fraudulent'].astype(int)

    # Split train/test (80/20) with stratification to preserve fraud ratio
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    print(f"[ML-SYSTEM] Training samples: {len(X_train)}, Testing samples: {len(X_test)}")

    # Vectorize with sublinear TF scaling and n-grams
    print("[ML-SYSTEM] Vectorizing text with TF-IDF (1-2 ngrams, max 15,000 features)...")
    vectorizer = TfidfVectorizer(
        max_features=15000,
        ngram_range=(1, 2),
        stop_words='english',
        sublinear_tf=True
    )
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    # Train model with balanced class weight to solve imbalanced data
    print("[ML-SYSTEM] Training Classifier with class-balanced weighting...")
    model = LogisticRegression(
        C=5.0,
        class_weight='balanced',
        max_iter=1000,
        random_state=42
    )
    model.fit(X_train_vec, y_train)

    # Evaluate
    y_pred = model.predict(X_test_vec)
    y_prob = model.predict_proba(X_test_vec)[:, 1]

    acc = accuracy_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_prob)

    print("\n================== MODEL EVALUATION ==================")
    print(f"Accuracy:  {acc * 100:.2f}%")
    print(f"F1-Score:  {f1:.4f}")
    print(f"ROC-AUC:   {roc_auc:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=['Legitimate', 'Fraudulent']))
    print("======================================================\n")

    # Save artifact
    artifact = {
        'model': model,
        'vectorizer': vectorizer,
        'metrics': {'accuracy': acc, 'f1': f1, 'roc_auc': roc_auc}
    }
    joblib.dump(artifact, MODEL_SAVE_PATH)
    print(f"[SUCCESS] Model and vectorizer successfully saved to: {MODEL_SAVE_PATH}")

if __name__ == '__main__':
    train_emscad()
