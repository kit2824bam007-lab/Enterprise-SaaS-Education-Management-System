import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log(`[Socket.io] Client Connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`[Socket.io] Client Disconnected: ${client.id}`);
  }

  @SubscribeMessage('join_class_room')
  handleJoinClassRoom(@ConnectedSocket() client: Socket, @MessageBody() data: { classId: string }) {
    client.join(`class_${data.classId}`);
    return { status: 'joined', room: `class_${data.classId}` };
  }

  @SubscribeMessage('qr_checkin_scanned')
  handleQRCheckin(@MessageBody() data: { classId: string; studentId: string; studentName: string }) {
    // Broadcast live attendance update to teacher view
    this.server.to(`class_${data.classId}`).emit('attendance_updated', {
      studentId: data.studentId,
      studentName: data.studentName,
      timestamp: new Date().toISOString(),
      status: 'present',
    });
  }

  @SubscribeMessage('proctoring_alert')
  handleProctoringAlert(@MessageBody() data: { examId: string; studentId: string; alertType: string; count: number }) {
    // Broadcast proctoring alert to teacher proctoring dashboard
    this.server.to(`exam_${data.examId}`).emit('proctoring_violation_logged', {
      studentId: data.studentId,
      alertType: data.alertType,
      count: data.count,
      timestamp: new Date().toISOString(),
    });
  }

  @SubscribeMessage('whiteboard_draw')
  handleWhiteboardDraw(@ConnectedSocket() client: Socket, @MessageBody() data: { classId: string; stroke: any }) {
    client.to(`class_${data.classId}`).emit('whiteboard_draw_receive', data.stroke);
  }

  sendNotificationToUser(userId: string, notification: any) {
    this.server.emit(`user_notification_${userId}`, notification);
  }
}
