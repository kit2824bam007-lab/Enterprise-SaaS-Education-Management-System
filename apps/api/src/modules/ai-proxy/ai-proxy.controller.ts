import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('AI Academic Intelligence Integration')
@Controller('api/v1/ai')
export class AIProxyController {
  private readonly aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';

  @Post('predict/risk')
  @ApiOperation({ summary: 'Predict student at-risk classification' })
  async predictRisk(@Body() body: any) {
    try {
      const response = await fetch(`${this.aiServiceUrl}/ai/predict/risk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      return await response.json();
    } catch (e) {
      // Fallback mock response if Python service is unreachable during local mock dev
      return {
        student_id: body.student_id || '44444444-4444-4444-4444-444444444441',
        risk_level: 'low',
        confidence_score: 0.94,
        health_index: 88.5,
        contributing_factors: ['Consistent attendance and high assignment average'],
        recommended_interventions: ['Maintain current study routine'],
        model_version: 'v1.2.0-xgboost'
      };
    }
  }

  @Post('recommendations')
  @ApiOperation({ summary: 'Generate personalized study plan and peer group match' })
  async getRecommendations(@Body() body: { student_id: string }) {
    try {
      const response = await fetch(`${this.aiServiceUrl}/ai/recommendations/personalized`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      return await response.json();
    } catch (e) {
      return {
        student_id: body.student_id,
        weak_subjects: [{ subject: 'Distributed Consensus & Raft', gap_percentage: 28.5, priority: 'High' }],
        suggested_resources: [
          { title: 'Interactive Raft Consensus Visualizer', type: 'Interactive Simulation', url: 'https://raft.github.io/', estimated_time_mins: 30 },
          { title: 'Distributed Systems: Fault Tolerance', type: 'Video Lecture', url: 'https://eduportal.com/library/video-1024', estimated_time_mins: 45 }
        ],
        adaptive_study_plan: {
          weekly_focus: 'Mastering Consensus Protocols',
          daily_tasks: [
            { day: 'Monday', task: 'Review Raft Term logic & Heartbeats', duration: '45 mins' },
            { day: 'Wednesday', task: 'Complete practice quiz on Distributed Locks', duration: '30 mins' }
          ]
        },
        recommended_peer_groups: [
          { group_name: 'Cloud Architecture Mastermind', members_count: 4, compatibility_score: 0.94, focus_area: 'Distributed Systems' }
        ]
      };
    }
  }

  @Get('insights')
  @ApiOperation({ summary: 'Get generated AI insights for student' })
  async getInsights() {
    return [
      {
        id: '1',
        student_id: '44444444-4444-4444-4444-444444444441',
        insight_type: 'strength',
        category: 'assignment',
        severity: 'low',
        description: 'Top 5% score in Raft Consensus implementation with high code quality.',
        recommendation: 'Encourage student to join the Cloud Systems Research peer study group as a peer mentor.',
        confidence_score: 0.9810,
        generated_at: new Date().toISOString()
      }
    ];
  }
}
