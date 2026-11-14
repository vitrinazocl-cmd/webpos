import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool, PoolClient } from 'pg';
import { TenantContext } from '../tenancy/tenant.context';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool: Pool;

  constructor() {
    const connectionString =
      process.env.DATABASE_URL ||
      process.env.NETLIFY_DB_URL ||
      `postgresql://${process.env.DB_USER || 'webpos_admin'}:${process.env.DB_PASSWORD || 'webpos_super_secret_password_2026'}@${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || '5432'}/${process.env.DB_NAME || 'webpos_operational'}`;

    this.pool = new Pool({
      connectionString,
      max: 20,
      idleTimeoutMillis: 30000,
    });
  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  /**
   * Executes a callback inside an ACID PostgreSQL transaction with Tenant RLS enforced.
   */
  async withTenantTransaction<T>(fn: (client: PoolClient, tenantId: string) => Promise<T>): Promise<T> {
    const tenantId = TenantContext.getTenantId();
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(`SELECT set_config('app.current_tenant_id', $1, true)`, [tenantId]);
      const result = await fn(client, tenantId);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      try {
        await client.query('ROLLBACK');
      } catch {
        // ignore rollback error
      }
      throw error;
    } finally {
      client.release();
    }
  }
}
