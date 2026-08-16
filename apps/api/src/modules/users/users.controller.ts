import { Controller, Get, Post, Put, Delete, Param, Query, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Users Management')
@Controller('api/v1/users')
export class UsersController {
  @Get()
  @ApiOperation({ summary: 'Get paginated list of users filtered by role' })
  async getUsers(@Query('role') role?: string, @Query('search') search?: string) {
    const mockUsers = [
      { id: '11111111-1111-1111-1111-111111111111', email: 'superadmin@eduportal.com', role: 'super_admin', profile: { first_name: 'Elena', last_name: 'Rostova', department: 'Executive Office' }, is_active: true },
      { id: '22222222-2222-2222-2222-222222222222', email: 'admin@eduportal.com', role: 'admin', profile: { first_name: 'Marcus', last_name: 'Vance', department: 'Academic Affairs' }, is_active: true },
      { id: '33333333-3333-3333-3333-333333333331', email: 'teacher@eduportal.com', role: 'teacher', profile: { first_name: 'Dr. Sarah', last_name: 'Chen', department: 'Computer Science' }, is_active: true },
      { id: '44444444-4444-4444-4444-444444444441', email: 'student@eduportal.com', role: 'student', profile: { first_name: 'Alex', last_name: 'Rivera', department: 'Computer Science' }, is_active: true },
      { id: '44444444-4444-4444-4444-444444444442', email: 'student2@eduportal.com', role: 'student', profile: { first_name: 'Maya', last_name: 'Lin', department: 'Computer Science' }, is_active: true },
      { id: '44444444-4444-4444-4444-444444444443', email: 'student3@eduportal.com', role: 'student', profile: { first_name: 'Jordan', last_name: 'Smyth', department: 'Data Science' }, is_active: true }
    ];

    let filtered = mockUsers;
    if (role) {
      filtered = filtered.filter(u => u.role === role);
    }
    if (search) {
      filtered = filtered.filter(u => u.email.includes(search) || u.profile.first_name.toLowerCase().includes(search.toLowerCase()));
    }
    return { data: filtered, total: filtered.length, page: 1, limit: 10 };
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return {
      id,
      email: 'student@eduportal.com',
      role: 'student',
      profile: { first_name: 'Alex', last_name: 'Rivera', phone: '+1-555-0104', department: 'Computer Science' },
      is_active: true,
      created_at: new Date().toISOString()
    };
  }

  @Post('bulk-import')
  @ApiOperation({ summary: 'Bulk import users via CSV payload' })
  async bulkImport(@Body() body: { users: any[] }) {
    return {
      imported_count: body.users ? body.users.length : 5,
      status: 'success',
      message: 'Bulk user import completed successfully'
    };
  }
}
