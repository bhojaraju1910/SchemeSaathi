import mongoose from 'mongoose';

export type StorageMode = 'mongodb' | 'memory';

export class DatabaseUnavailableError extends Error {
  statusCode: number;
  constructor(message = 'Database service is unavailable.') {
    super(message);
    this.name = 'DatabaseUnavailableError';
    this.statusCode = 503;
  }
}

interface MongooseGlobalCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  storageMode: StorageMode;
  loggedMemoryMode: boolean;
  lastFailureAt?: number;
  lastFailureUri?: string;
}

const FAILURE_COOLDOWN_MS = 15_000;

const globalForMongoose = globalThis as unknown as {
  __ssMongooseCache?: MongooseGlobalCache;
};

const cache: MongooseGlobalCache =
  globalForMongoose.__ssMongooseCache ||
  (globalForMongoose.__ssMongooseCache = {
    conn: null,
    promise: null,
    storageMode: 'memory',
    loggedMemoryMode: false,
  });

export function getStorageMode(): StorageMode {
  if (mongoose.connection.readyState === 1) {
    return 'mongodb';
  }
  return cache.storageMode;
}

export function isMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

const MONGO_ENV_KEYS = [
  'MONGODB_URI',
  'MONGO_URI',
  'MONGODB_URL',
  'MONGO_URL',
  'DATABASE_URL',
] as const;

export function getMongoUriFromEnv(): string {
  for (const key of MONGO_ENV_KEYS) {
    const raw = process.env[key];
    if (typeof raw !== 'string') continue;
    const cleaned = raw.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
    if (!cleaned) continue;
    if (key === 'DATABASE_URL' && !/^mongodb(\+srv)?:\/\//i.test(cleaned)) {
      continue;
    }
    return cleaned;
  }
  return '';
}

/**
 * Connects to MongoDB Atlas with serverless connection caching across invocations.
 * - In production (NODE_ENV=production), missing or failing MONGODB_URI throws HTTP 503 for non-demo writes/sessions.
 * - Local in-memory store is allowed when NODE_ENV !== 'production' and MONGODB_URI is empty,
 *   or for read-only public scheme catalog & seeded demo sessions when MongoDB is unreachable.
 */
export async function connectDB(): Promise<void> {
  const uri = getMongoUriFromEnv();
  const isProd = process.env.NODE_ENV === 'production';

  if (!uri) {
    if (isProd) {
      cache.storageMode = 'memory';
      throw new DatabaseUnavailableError(
        'Database service unavailable: MONGODB_URI is not configured.'
      );
    }
    cache.storageMode = 'memory';
    if (!cache.loggedMemoryMode) {
      cache.loggedMemoryMode = true;
      console.log(
        '[SchemeSaathi] MONGODB_URI is empty in development; using local memory datastore (never used in production).'
      );
    }
    return;
  }

  if (mongoose.connection.readyState === 1 && cache.conn) {
    cache.storageMode = 'mongodb';
    cache.lastFailureAt = undefined;
    return;
  }

  if (
    cache.lastFailureAt &&
    cache.lastFailureUri === uri &&
    Date.now() - cache.lastFailureAt < FAILURE_COOLDOWN_MS
  ) {
    cache.storageMode = 'memory';
    throw new DatabaseUnavailableError(
      'Unable to connect to database right now. Please try again shortly.'
    );
  }

  if (!cache.promise) {
    console.log(
      '[SchemeSaathi] Connecting to MongoDB at:',
      uri.replace(/:([^:@]{3,})@/, ':****@')
    );
    cache.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 10,
      })
      .then((conn) => {
        console.log('[SchemeSaathi] MongoDB Connected successfully.');
        cache.lastFailureAt = undefined;
        return conn;
      });
  }

  try {
    cache.conn = await cache.promise;
    cache.storageMode = 'mongodb';
  } catch (err: any) {
    cache.promise = null;
    cache.conn = null;
    cache.storageMode = 'memory';
    cache.lastFailureAt = Date.now();
    cache.lastFailureUri = uri;
    console.error('[SchemeSaathi] MongoDB connection failed:', err?.message || err);
    throw new DatabaseUnavailableError(
      'Unable to connect to database right now. Please try again shortly.'
    );
  }
}
