import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Pool, PoolClient, QueryResult } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool: Pool;

  onModuleInit() {
    this.pool = new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres123',
      database: process.env.DB_NAME || 'eduportal',
      max: 50,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  async query(text: string, params?: any[], institutionId?: string, userId?: string): Promise<QueryResult> {
    const client: PoolClient = await this.pool.connect();
    try {
      if (institutionId) {
        await client.query(`SET LOCAL app.current_institution_id = '${institutionId}';`);
      }
      if (userId) {
        await client.query(`SET LOCAL app.current_user_id = '${userId}';`);
      }
      const res = await client.query(text, params);
      return res;
    } finally {
      client.release();
    }
  }
}
