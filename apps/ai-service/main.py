"""
EduPortal Pro - AI Microservice API (FastAPI)
Exposes machine learning models for risk prediction, personalized study recommendations, 
NLP assignment auto-grading & plagiarism detection, grade forecasting, and batch insight generation.
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from datetime import datetime

from models.risk_predictor import RiskPredictor
from models.recommendation_engine import RecommendationEngine
from models.assignment_analyzer import AssignmentAnalyzer
from models.grade_forecaster import GradeForecaster

app = FastAPI(
    title="EduPortal Pro - AI Academic Intelligence Microservice",
    description="Production Machine Learning & NLP API servicing student performance analytics, plagiarism checks, and adaptive study plans.",
    version="1.2.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Enable CORS for Next.js frontend and NestJS backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Model Instances
risk_predictor = RiskPredictor()
recommendation_engine = RecommendationEngine()
assignment_analyzer = AssignmentAnalyzer()
grade_forecaster = GradeForecaster()

# ----------------------------------------------------------------------------
# Request & Response Schemas
# ----------------------------------------------------------------------------
class RiskPredictRequest(BaseModel):
    student_id: str
    attendance_rate: float = Field(..., ge=0.0, le=100.0)
    assignment_scores: List[float] = Field(default_factory=list)
    exam_scores: List[float] = Field(default_factory=list)
    engagement_metrics: Dict[str, Any] = Field(default_factory=dict)

class RecommendationRequest(BaseModel):
    student_id: str

class AssignmentAnalyzeRequest(BaseModel):
    submission_text: str
    rubric: Dict[str, Any] = Field(default_factory=dict)

class GradeForecastRequest(BaseModel):
    student_id: str
    historical_data: List[Dict[str, Any]] = Field(default_factory=list)

class BatchInsightRequest(BaseModel):
    institution_id: str

# ----------------------------------------------------------------------------
# API Endpoints
# ----------------------------------------------------------------------------
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "eduportal-ai-service",
        "timestamp": datetime.utcnow().isoformat()
    }

@app.post("/ai/predict/risk")
def predict_student_risk(payload: RiskPredictRequest):
    """
    POST /ai/predict/risk
    Evaluates XGBoost model to classify student risk tier (low/medium/high/critical).
    """
    try:
        result = risk_predictor.predict(
            student_id=payload.student_id,
            attendance_rate=payload.attendance_rate,
            assignment_scores=payload.assignment_scores,
            exam_scores=payload.exam_scores,
            engagement_metrics=payload.engagement_metrics
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ai/recommendations/personalized")
def generate_personalized_recommendations(payload: RecommendationRequest):
    """
    POST /ai/recommendations/personalized
    Generates weak subject diagnosis, resource suggestions, and peer study group pairings.
    """
    try:
        return recommendation_engine.generate_recommendations(student_id=payload.student_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ai/analyze/assignment")
def analyze_assignment(payload: AssignmentAnalyzeRequest):
    """
    POST /ai/analyze/assignment
    Runs TF-IDF semantic similarity for plagiarism and NLP auto-grading score calculation.
    """
    try:
        return assignment_analyzer.analyze(
            submission_text=payload.submission_text,
            rubric=payload.rubric
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ai/forecast/grades")
def forecast_student_grades(payload: GradeForecastRequest):
    """
    POST /ai/forecast/grades
    Time-series forecasting for upcoming assessment scores and cumulative GPA.
    """
    try:
        return grade_forecaster.forecast(
            student_id=payload.student_id,
            historical_data=payload.historical_data
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/ai/insights/batch")
def generate_batch_insights(payload: BatchInsightRequest, background_tasks: BackgroundTasks):
    """
    POST /ai/insights/batch
    Triggers background batch process generating AI insights for all students in an institution.
    """
    def run_batch():
        print(f"[Batch Processing] Running full insight generation for institution {payload.institution_id}")

    background_tasks.add_task(run_batch)
    return {
        "message": f"Batch insight generation queued for institution {payload.institution_id}",
        "status": "queued",
        "timestamp": datetime.utcnow().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
