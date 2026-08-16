import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { AuthController } from './modules/auth/auth.controller';
import { UsersController } from './modules/users/users.controller';
import { CoursesController } from './modules/courses/courses.controller';
import { AssignmentsController } from './modules/assignments/assignments.controller';
import { SubmissionsController } from './modules/submissions/submissions.controller';
import { AttendanceController } from './modules/attendance/attendance.controller';
import { ExamsController } from './modules/exams/exams.controller';
import { ReportsController } from './modules/reports/reports.controller';
import { AIProxyController } from './modules/ai-proxy/ai-proxy.controller';
import { EventsGateway } from './websockets/events.gateway';

@Module({
  imports: [],
  controllers: [
    AuthController,
    UsersController,
    CoursesController,
    AssignmentsController,
    SubmissionsController,
    AttendanceController,
    ExamsController,
    ReportsController,
    AIProxyController,
  ],
  providers: [DatabaseService, EventsGateway],
})
export class AppModule {}
