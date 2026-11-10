import { AsyncLocalStorage } from 'async_hooks';

export interface TenantContextData {
  tenantId: string;
  userId: string;
  role: string;
  businessType: string;
}

export class TenantContext {
  private static readonly storage = new AsyncLocalStorage<TenantContextData>();

  static run(data: TenantContextData, callback: () => Promise<any>): Promise<any> {
    return this.storage.run(data, callback);
  }

  static get(): TenantContextData {
    const context = this.storage.getStore();
    if (!context) {
      throw new Error('TenantContext: No active tenant context found for this request.');
    }
    return context;
  }

  static getTenantId(): string {
    return this.get().tenantId;
  }

  static getUserId(): string {
    return this.get().userId;
  }

  static getRole(): string {
    return this.get().role;
  }
}
