import {
  WebSocketGateway as WSGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WSGateway({
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
  },
})
export class WebSocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;
  
  private logger: Logger = new Logger('WebSocketGateway');

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  // Emit content update events
  broadcastContentUpdate(type: string, data: any) {
    this.server.emit('contentUpdate', { type, data });
  }

  // Emit blog updates
  broadcastBlogUpdate(action: 'created' | 'updated' | 'deleted', blog: any) {
    this.server.emit('blogUpdate', { action, blog });
  }

  // Emit CTF updates
  broadcastCtfUpdate(action: 'created' | 'updated' | 'deleted', ctf: any) {
    this.server.emit('ctfUpdate', { action, ctf });
  }

  // Emit workshop updates
  broadcastWorkshopUpdate(action: 'created' | 'updated' | 'deleted', workshop: any) {
    this.server.emit('workshopUpdate', { action, workshop });
  }

  // Join room for admin updates
  @SubscribeMessage('joinAdminRoom')
  handleJoinAdminRoom(@ConnectedSocket() client: Socket) {
    client.join('admin');
    this.logger.log(`Client ${client.id} joined admin room`);
  }

  // Leave admin room
  @SubscribeMessage('leaveAdminRoom')
  handleLeaveAdminRoom(@ConnectedSocket() client: Socket) {
    client.leave('admin');
    this.logger.log(`Client ${client.id} left admin room`);
  }

  // Emit admin-specific notifications
  broadcastToAdmins(message: string, data?: any) {
    this.server.to('admin').emit('adminNotification', { message, data });
  }
}