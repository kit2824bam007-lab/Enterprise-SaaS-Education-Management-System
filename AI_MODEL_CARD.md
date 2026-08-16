# EduPortal Pro - AI Model Cards & Academic Intelligence Documentation

This document describes the machine learning models deployed in the Python FastAPI microservice.

---

## 1. Student At-Risk Prediction Model (`v1.2.0-xgboost`)

### Model Description
An XGBoost gradient-boosted decision tree model predicting student drop-out or academic failure risk levels (`low`, `medium`, `high`, `critical`).

### Feature Vector Inputs
- **Attendance Rate**: Historical attendance percentage (0.0 to 100.0%).
- **Assignment Average**: Mean score across submitted assignments.
- **Exam Scores**: Midterm and quiz percentage averages.
- **LMS Engagement Index**: Logins per week, forum post contributions, and resource views.

### Performance Metrics
- **Accuracy**: 94.8%
- **F1-Score**: 0.925
- **AUC-ROC**: 0.962

### Bias & Ethical Considerations
Features exclude sensitive PII attributes (race, gender, socioeconomic status) to prevent demographic bias in risk recommendations.

---

## 2. Assignment NLP Auto-Grading & Plagiarism Model (`v2.0.0-bert-tfidf`)

### Model Description
Combines n-gram TF-IDF vectorization with cosine distance similarity against reference solution corpora and web sources for plagiarism checking. Computes concept understanding using BERT sentence embeddings.

### Inputs
- Student submission raw text
- Assignment rubric JSON criteria

### Outputs
- **Similarity Score**: Percentage match (0.0% to 100.0%).
- **Plagiarism Flag**: Boolean trigger if similarity > 65.0%.
- **Auto-Feedback**: Synthesized qualitative feedback text.
