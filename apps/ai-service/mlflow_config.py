"""
EduPortal Pro - MLflow Tracking & Registry Configuration
Provides helper interfaces for logging model metrics, parameters, and registering versions.
"""

import os
import mlflow

class MLflowManager:
    def __init__(self):
        self.tracking_uri = os.getenv("MLFLOW_TRACKING_URI", "http://localhost:5000")
        mlflow.set_tracking_uri(self.tracking_uri)
        self.experiment_name = "EduPortal_Academic_Intelligence"
        try:
            mlflow.set_experiment(self.experiment_name)
        except Exception:
            pass

    def log_prediction_run(self, model_name: str, params: dict, metrics: dict):
        try:
            with mlflow.start_run(run_name=f"{model_name}_inference"):
                mlflow.log_params(params)
                mlflow.log_metrics(metrics)
        except Exception as e:
            print(f"[MLflow] Warning: Could not log run to {self.tracking_uri}: {e}")
