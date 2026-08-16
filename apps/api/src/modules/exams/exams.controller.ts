import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Examinations & Online Proctoring')
@Controller('api/v1/exams')
export class ExamsController {
  @Get()
  async getExams() {
    return [
      {
        id: '99999999-9999-9999-9999-999999999991',
        name: 'Midterm Examination: Distributed Systems Architecture',
        type: 'midterm',
        duration_minutes: 120,
        total_marks: 100,
        is_proctored: true,
        status: 'scheduled',
        schedule: { date: '2026-09-20', start_time: '10:00 AM', end_time: '12:00 PM' }
      }
    ];
  }

  @Post(':id/start')
  @ApiOperation({ summary: 'Start online exam session & initialize proctoring listener' })
  async startExam(@Param('id') id: string) {
    return {
      exam_session_id: 'session_102030',
      exam_id: id,
      started_at: new Date().toISOString(),
      duration_minutes: 120,
      question_paper: {
        questions: [
          {
            id: 1,
            type: 'mcq',
            question: 'What is the primary guarantee of the two-phase commit protocol?',
            options: ['Linearizability', 'Atomicity', 'Eventual Consistency', 'Partition Tolerance'],
            marks: 10
          },
          {
            id: 2,
            type: 'mcq',
            question: 'In Raft consensus, what happens when an election timeout expires?',
            options: ['Node crashes', 'Follower transitions to Candidate', 'Leader abdicates', 'Log is truncated'],
            marks: 10
          },
          {
            id: 3,
            type: 'essay',
            question: 'Explain Paxos versus Raft consensus algorithms in terms of leader state and clarity.',
            marks: 20
          }
        ]
      }
    };
  }

  @Post(':id/submit')
  @ApiOperation({ summary: 'Submit online exam answers and log proctoring violations' })
  async submitExam(@Param('id') id: string, @Body() body: { answers: any[]; proctoring_violations_count: number }) {
    return {
      submission_id: 'esub_908070',
      submitted_at: new Date().toISOString(),
      score: 85.0,
      proctoring_violations_flagged: body.proctoring_violations_count > 2,
      status: 'submitted'
    };
  }
}
