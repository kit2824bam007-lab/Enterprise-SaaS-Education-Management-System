import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import * as jwt from 'jsonwebtoken';

const QR_SECRET = process.env.QR_SECRET || 'eduportal_qr_token_secret_key_2026';

@ApiTags('Attendance & Dynamic QR Scan')
@Controller('api/v1/attendance')
export class AttendanceController {

  @Get()
  @ApiOperation({ summary: 'Get attendance history & statistics' })
  async getAttendance(@Query('student_id') studentId?: string, @Query('class_id') classId?: string) {
    return [
      { id: '1', date: '2026-08-14', class_name: 'CS-401: Advanced Distributed Systems', status: 'present', check_in_time: '10:02 AM', method: 'qr_scan' },
      { id: '2', date: '2026-08-15', class_name: 'CS-401: Advanced Distributed Systems', status: 'present', check_in_time: '10:00 AM', method: 'qr_scan' },
      { id: '3', date: '2026-08-16', class_name: 'DS-502: Applied Machine Learning', status: 'late', check_in_time: '02:14 PM', method: 'manual' }
    ];
  }

  @Post('qr-generate')
  @ApiOperation({ summary: 'Generate dynamic rotating QR token for live class attendance' })
  async generateQRToken(@Body() body: { class_id: string; teacher_id: string }) {
    // Generate rotating token valid for 30 seconds
    const token = jwt.sign(
      { class_id: body.class_id, teacher_id: body.teacher_id, timestamp: Date.now() },
      QR_SECRET,
      { expiresIn: '30s' }
    );
    return {
      class_id: body.class_id,
      qr_token: token,
      expires_in_seconds: 30,
      generated_at: new Date().toISOString()
    };
  }

  @Post('qr-scan')
  @ApiOperation({ summary: 'Process student camera QR code scan check-in' })
  async processQRScan(@Body() body: { qr_token: string; student_id: string }) {
    try {
      const decoded: any = jwt.verify(body.qr_token, QR_SECRET);
      return {
        success: true,
        message: 'Attendance check-in verified successfully!',
        class_id: decoded.class_id,
        student_id: body.student_id,
        check_in_time: new Date().toISOString(),
        status: 'present'
      };
    } catch (err) {
      return {
        success: false,
        message: 'Invalid or expired QR code token. Please scan the current code displayed by teacher.',
        status: 'failed'
      };
    }
  }
}
