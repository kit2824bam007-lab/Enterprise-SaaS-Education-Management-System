import { Controller, Get, Post, Put, Param, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Assignments & Rubrics')
@Controller('api/v1/assignments')
export class AssignmentsController {
  @Get()
  @ApiOperation({ summary: 'List assignments for class or student' })
  async getAssignments(@Query('class_id') classId?: string) {
    return [
      {
        id: '77777777-7777-7777-7777-777777777771',
        class_id: '66666666-6666-6666-6666-666666666661',
        course_name: 'Advanced Distributed Systems & Cloud Architecture',
        title: 'Assignment 1: Distributed Raft Consensus Engine',
        description: 'Implement a multi-node Raft consensus cluster in Node.js/TypeScript handling leader election and log replication.',
        type: 'project',
        max_score: 100.0,
        due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        allow_late_submission: true,
        rubric: {
          criteria: [
            { name: 'Leader Election Logic', weight: 40, max_points: 40 },
            { name: 'Log Replication & State Machine', weight: 40, max_points: 40 },
            { name: 'Fault Tolerance Unit Tests', weight: 20, max_points: 20 }
          ]
        }
      }
    ];
  }

  @Post()
  @ApiOperation({ summary: 'Create assignment with dynamic rubric builder' })
  async createAssignment(@Body() body: any) {
    return {
      id: '77777777-7777-7777-7777-777777777772',
      ...body,
      created_at: new Date().toISOString()
    };
  }

  @Get(':id')
  async getAssignmentById(@Param('id') id: string) {
    return {
      id,
      title: 'Assignment 1: Distributed Raft Consensus Engine',
      description: 'Implement a multi-node Raft consensus cluster in Node.js/TypeScript handling leader election and log replication.',
      max_score: 100.0,
      due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      rubric: {
        criteria: [
          { name: 'Leader Election Logic', weight: 40, max_points: 40 },
          { name: 'Log Replication & State Machine', weight: 40, max_points: 40 },
          { name: 'Fault Tolerance Unit Tests', weight: 20, max_points: 20 }
        ]
      }
    };
  }
}
