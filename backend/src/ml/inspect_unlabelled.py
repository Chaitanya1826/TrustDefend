import os
import pandas as pd

EXCEL_PATH = r"C:\Users\chait\.gemini\antigravity-ide\scratch\TrustDefend\backend\preprocessed_unlabelled_data_bert.xlsx"

print("[INFO] Inspecting columns and first 5 rows of unlabelled excel...")
df = pd.read_excel(EXCEL_PATH, nrows=5)
print("Columns:", list(df.columns))
print("\nFirst row sample:")
for col in df.columns:
    val = str(df[col].iloc[0])
    print(f"  {col}: {val[:100]}..." if len(val) > 100 else f"  {col}: {val}")
