import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 200 },  // Ramp up to 200 users
    { duration: '1m', target: 1000 },  // Spike to 1,000 concurrent users
    { duration: '30s', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<200'], // 95% of requests must complete under 200ms
  },
};

export default function () {
  const BASE_URL = 'http://localhost:4000/api/v1';

  // 1. Test Courses Catalog Endpoint
  const coursesRes = http.get(`${BASE_URL}/courses`);
  check(coursesRes, {
    'courses status is 200': (r) => r.status === 200,
    'courses response time < 200ms': (r) => r.timings.duration < 200,
  });

  // 2. Test AI Risk Prediction Proxy Endpoint
  const aiPayload = JSON.stringify({
    student_id: '44444444-4444-4444-4444-444444444441',
    attendance_rate: 98.0,
    assignment_scores: [95.0, 96.5],
    exam_scores: [92.0]
  });

  const aiRes = http.post(`${BASE_URL}/ai/predict/risk`, aiPayload, {
    headers: { 'Content-Type': 'application/json' },
  });

  check(aiRes, {
    'AI status is 200': (r) => r.status === 200,
    'AI prediction contains risk_level': (r) => r.body.includes('risk_level'),
  });

  sleep(1);
}
