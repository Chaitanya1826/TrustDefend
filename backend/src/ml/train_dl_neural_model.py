"""
Trains a Multi-Layer Deep Neural Network (MLPClassifier: Input -> 128 -> 64 -> 32 -> 1)
on the 17,880-record EMSCAD dataset (fake_job_postings.csv), evaluates it on the 20%
stratified holdout test split, saves the .joblib model artifact, and exports all
layer weights, biases, vocabulary, and IDF weights for zero-dependency Node.js inference.
"""

import os
import sys
import json
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, classification_report

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CSV_PATH = os.path.join(BASE_DIR, 'fake_job_postings.csv')
ML_DIR = os.path.dirname(os.path.abspath(__file__))
JOBLIB_PATH = os.path.join(ML_DIR, 'dl_neural_model.joblib')
JSON_PATH = os.path.join(ML_DIR, 'dl_neural_model_weights.json')


def train_dl_neural_network():
    print(f"[DL-SYSTEM] Loading EMSCAD dataset from: {CSV_PATH}")
    if not os.path.exists(CSV_PATH):
        print(f"[ERROR] Dataset not found at {CSV_PATH}")
        sys.exit(1)

    df = pd.read_csv(CSV_PATH)
    print(f"[DL-SYSTEM] Total records loaded: {len(df)}")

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

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print("[DL-SYSTEM] Vectorizing text with Sublinear TF-IDF (max 2,000 features, 1-2 ngrams)...")
    vectorizer = TfidfVectorizer(
        max_features=2000,
        ngram_range=(1, 2),
        stop_words='english',
        sublinear_tf=True,
        norm='l2'
    )
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    print("[DL-SYSTEM] Training Deep Neural Network (MLP: 2000 -> 128 -> 64 -> 32 -> 1, ReLU, Adam)...")
    mlp = MLPClassifier(
        hidden_layer_sizes=(128, 64, 32),
        activation='relu',
        solver='adam',
        alpha=0.001,
        batch_size=64,
        learning_rate_init=0.001,
        max_iter=30,
        early_stopping=True,
        validation_fraction=0.1,
        n_iter_no_change=5,
        random_state=42,
        verbose=True
    )
    mlp.fit(X_train_vec, y_train)

    y_pred = mlp.predict(X_test_vec)
    y_prob = mlp.predict_proba(X_test_vec)[:, 1]

    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred)
    rec = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    roc_auc = roc_auc_score(y_test, y_prob)

    print("\n=============== DL MODEL EVALUATION ===============")
    print(f"Architecture: Input({X_train_vec.shape[1]}) -> Dense(128, ReLU) -> Dense(64, ReLU) -> Dense(32, ReLU) -> Output(1, Sigmoid)")
    print(f"Epochs Run:   {mlp.n_iter_}")
    print(f"Accuracy:     {acc * 100:.2f}%")
    print(f"Precision:    {prec:.4f}")
    print(f"Recall:       {rec:.4f}")
    print(f"F1-Score:     {f1:.4f}")
    print(f"ROC-AUC:      {roc_auc:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=['Legitimate', 'Fraudulent']))
    print("===================================================\n")

    artifact = {
        'model': mlp,
        'vectorizer': vectorizer,
        'metrics': {
            'accuracy': float(acc),
            'precision': float(prec),
            'recall': float(rec),
            'f1': float(f1),
            'roc_auc': float(roc_auc)
        }
    }
    joblib.dump(artifact, JOBLIB_PATH)
    print(f"[SUCCESS] Saved DL joblib artifact to: {JOBLIB_PATH}")

    # Export weights for pure Node.js forward pass
    vocab = {term: int(idx) for term, idx in vectorizer.vocabulary_.items()}
    idf = [round(float(val), 5) for val in vectorizer.idf_]

    layers = []
    for layer_idx, (W, b) in enumerate(zip(mlp.coefs_, mlp.intercepts_)):
        activation = 'sigmoid' if layer_idx == len(mlp.coefs_) - 1 else 'relu'
        layers.append({
            'in_dim': int(W.shape[0]),
            'out_dim': int(W.shape[1]),
            'activation': activation,
            'weights': [[round(float(v), 5) for v in row] for row in W],
            'biases': [round(float(v), 5) for v in b]
        })

    total_params = sum(W.size + b.size for W, b in zip(mlp.coefs_, mlp.intercepts_))
    export_payload = {
        'architecture': f"MLP({X_train_vec.shape[1]} -> 128 -> 64 -> 32 -> 1)",
        'total_parameters': int(total_params),
        'epochs': int(mlp.n_iter_),
        'metrics': {
            'accuracy': round(acc * 100, 2),
            'precision': round(prec, 4),
            'recall': round(rec, 4),
            'f1_score': round(f1, 4),
            'roc_auc': round(roc_auc, 4)
        },
        'vocabulary': vocab,
        'idf': idf,
        'layers': layers
    }

    with open(JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(export_payload, f, separators=(',', ':'))

    size_mb = os.path.getsize(JSON_PATH) / (1024 * 1024)
    print(f"[SUCCESS] Exported DL weights ({total_params} parameters, {size_mb:.2f} MB) to: {JSON_PATH}")


if __name__ == '__main__':
    train_dl_neural_network()
