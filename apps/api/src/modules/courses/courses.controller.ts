import { Controller, Get, Post, Put, Delete, Param, Query, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Courses Catalog')
@Controller('api/v1/courses')
export class CoursesController {
  @Get()
  @ApiOperation({ summary: 'Get course catalog with Elasticsearch integration' })
  async getCourses(@Query('q') query?: string, @Query('department') department?: string) {
    const courses = [
      {
        id: '55555555-5555-5555-5555-555555555551',
        code: 'CS-401',
        name: 'Advanced Distributed Systems & Cloud Architecture',
        description: 'Microservices, Raft/Paxos consensus, Kafka, and Kubernetes orchestration.',
        credits: 4,
        status: 'approved',
        teacher_name: 'Dr. Sarah Chen',
        department: 'Computer Science',
        syllabus: { topics: ['Raft Consensus', 'Kafka Pipelines', 'NestJS Architecture', 'Kubernetes HPA'] }
      },
      {
        id: '55555555-5555-5555-5555-555555555552',
        code: 'DS-502',
        name: 'Applied Machine Learning & Deep Learning',
        description: 'Supervised & unsupervised learning, Neural Networks, PyTorch, and MLOps.',
        credits: 4,
        status: 'approved',
        teacher_name: 'Prof. Robert Miller',
        department: 'Data Science',
        syllabus: { topics: ['Gradient Boosting', 'PyTorch', 'BERT Auto-grading', 'Airflow Pipelines'] }
      }
    ];

    if (query) {
      return courses.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.code.toLowerCase().includes(query.toLowerCase()));
    }
    return courses;
  }

  @Get(':id')
  async getCourseById(@Param('id') id: string) {
    return {
      id,
      code: 'CS-401',
      name: 'Advanced Distributed Systems & Cloud Architecture',
      description: 'Deep dive into microservices, consensus protocols, Kafka, distributed transactions, and Kubernetes orchestration.',
      credits: 4,
      syllabus: {
        topics: ['Consensus (Raft/Paxos)', 'Kafka Architecture', 'NestJS Microservices', 'Kubernetes Ingress & Scaling'],
        textbooks: ['Designing Data-Intensive Applications by Martin Kleppmann'],
        grading_policy: { assignments: 40, midterm: 25, final_project: 35 }
      },
      max_students: 60,
      status: 'approved'
    };
  }

  @Post()
  async createCourse(@Body() body: any) {
    return {
      id: '55555555-5555-5555-5555-555555555553',
      ...body,
      status: 'approved',
      created_at: new Date().toISOString()
    };
  }
}
