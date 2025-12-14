import { Injectable } from '@nestjs/common';
import { Client } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

@Injectable()
export class DrizzleService {
  public db;

  constructor() {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
    const client = new Client({
      connectionString: String(process.env.DATABASE_URL),
    });

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call
    client.connect();

    this.db = drizzle(client);
  }
}
