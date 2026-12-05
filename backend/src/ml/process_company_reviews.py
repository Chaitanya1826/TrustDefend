import os
import json
import pandas as pd

EXCEL_PATH = r"C:\Users\chait\.gemini\antigravity-ide\scratch\TrustDefend\backend\preprocessed_unlabelled_data_bert.xlsx"
OUTPUT_JSON = r"C:\Users\chait\.gemini\antigravity-ide\scratch\TrustDefend\backend\src\utils\company_reputation_reviews.json"

print(f"[REPUTATION] Reading company reviews from {EXCEL_PATH}...")
# Read only the company and review count columns to optimize memory
df = pd.read_excel(EXCEL_PATH, usecols=['company_profile', 'No of reviews'])

# Clean and aggregate
df['company_profile'] = df['company_profile'].fillna('').astype(str).str.lower().str.strip()
df = df[df['company_profile'].str.len() > 1]
df['No of reviews'] = pd.to_numeric(df['No of reviews'], errors='coerce').fillna(0).astype(int)

# Group by company and get maximum reviews reported
reputation_map = df.groupby('company_profile')['No of reviews'].max().to_dict()

print(f"[REPUTATION] Extracted {len(reputation_map)} unique companies with review metrics.")

with open(OUTPUT_JSON, 'w', encoding='utf-8') as f:
    json.dump(reputation_map, f, ensure_ascii=False)

print(f"[SUCCESS] Saved reputation index to: {OUTPUT_JSON}")
