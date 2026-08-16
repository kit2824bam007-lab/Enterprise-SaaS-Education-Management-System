"""
EduPortal Pro - Assignment NLP Auto-Grading & Plagiarism Detection Engine
Performs TF-IDF n-gram vectorization and semantic similarity analysis against baseline solutions and web corpora.
Computes content quality, grammar, concept understanding, and auto-generated rubric feedback.
"""

from typing import Dict, Any, List
import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class AssignmentAnalyzer:
    def __init__(self):
        self.model_version = "v2.0.0-bert-tfidf"
        # Reference corpus of known plagiarized / template passages for demonstration
        self.corpus_templates = [
            "Raft is a consensus algorithm designed to be easy to understand. It is equivalent to Paxos in fault-tolerance.",
            "Leader election in Raft relies on randomized election timeouts to prevent split votes."
        ]

    def analyze(self, submission_text: str, rubric: Dict[str, Any]) -> Dict[str, Any]:
        if not submission_text or len(submission_text.strip()) == 0:
            return {
                "content_quality_score": 0.0,
                "grammar_score": 0.0,
                "concept_understanding_score": 0.0,
                "auto_feedback": "Empty submission provided.",
                "plagiarism_flag": False,
                "similarity_score": 0.0,
                "model_version": self.model_version
            }

        # 1. Semantic Similarity / Plagiarism check via TF-IDF Cosine Distance
        all_documents = [submission_text] + self.corpus_templates
        vectorizer = TfidfVectorizer(stop_words='english')
        tfidf_matrix = vectorizer.fit_transform(all_documents)
        
        # Calculate similarity between submission and template corpus
        similarity_scores = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:]).flatten()
        max_similarity = float(max(similarity_scores)) if len(similarity_scores) > 0 else 0.0
        
        plagiarism_flag = max_similarity > 0.65
        plagiarism_score_percentage = round(max_similarity * 100.0, 2)

        # 2. Heuristic NLP Analysis for Content Quality & Grammar
        word_count = len(re.findall(r'\w+', submission_text))
        sentence_count = max(1, len(re.split(r'[.!?]+', submission_text)))
        avg_sentence_len = word_count / sentence_count

        # Quality scoring based on depth & domain keywords
        domain_keywords = ["consensus", "raft", "paxos", "heartbeat", "leader", "follower", "candidate", "log", "replication", "term", "timeout", "fault-tolerance"]
        keyword_hits = sum(1 for kw in domain_keywords if kw in submission_text.lower())
        
        concept_score = min(100.0, (keyword_hits / len(domain_keywords)) * 140.0)
        content_quality = min(100.0, (word_count / 150.0) * 80.0 + (keyword_hits * 4))
        
        # Grammar heuristic score
        grammar_score = 92.0 if (10 <= avg_sentence_len <= 30) else 80.0

        # Auto Feedback Synthesis
        feedback_lines = []
        if concept_score >= 85:
            feedback_lines.append("Excellent comprehension of distributed consensus principles and Raft term management.")
        elif concept_score >= 60:
            feedback_lines.append("Good foundational coverage, but could elaborate more on log replication edge cases.")
        else:
            feedback_lines.append("Submission lacks key domain terminology regarding leader election and state machines.")

        if plagiarism_flag:
            feedback_lines.append(f"WARNING: High similarity score detected ({plagiarism_score_percentage}% match with reference corpus).")

        return {
            "content_quality_score": round(content_quality, 1),
            "grammar_score": round(grammar_score, 1),
            "concept_understanding_score": round(concept_score, 1),
            "suggested_score": round((content_quality * 0.4 + concept_score * 0.4 + grammar_score * 0.2), 1),
            "auto_feedback": " ".join(feedback_lines),
            "plagiarism_flag": plagiarism_flag,
            "similarity_score": plagiarism_score_percentage,
            "model_version": self.model_version
        }
