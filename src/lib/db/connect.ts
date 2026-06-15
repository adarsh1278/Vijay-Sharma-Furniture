import { Resolver } from "dns/promises";
import mongoose from "mongoose";
import { serverConfig } from "@/lib/config";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cache: MongooseCache = global.mongooseCache ?? { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cache;
}

async function resolveSrvUri(srvUri: string): Promise<string> {
  if (!srvUri.startsWith("mongodb+srv://")) {
    return srvUri;
  }

  const match = srvUri.match(/^mongodb\+srv:\/\/([^:]+):([^@]+)@([^/?]+)([^?]*)\??(.*)$/);
  if (!match) {
    return srvUri;
  }

  const [_, username, password, host, database, optionsStr] = match;

  try {
    const resolver = new Resolver();
    resolver.setServers(["8.8.8.8", "1.1.1.1"]);

    const addresses = await resolver.resolveSrv(`_mongodb._tcp.${host}`);
    if (!addresses || addresses.length === 0) {
      return srvUri;
    }

    const sortedAddresses = addresses.sort((a, b) => a.priority - b.priority || b.weight - a.weight);
    const hostportList = sortedAddresses.map((addr) => `${addr.name}:${addr.port}`).join(",");

    const params = new URLSearchParams(optionsStr);
    if (!params.has("ssl") && !params.has("tls")) {
      params.set("ssl", "true");
    }
    if (!params.has("authSource")) {
      params.set("authSource", "admin");
    }

    return `mongodb://${username}:${password}@${hostportList}${database}?${params.toString()}`;
  } catch (error) {
    console.error("DNS SRV resolution failed, falling back to standard URI:", error);
    return srvUri;
  }
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = (async () => {
      const uri = await resolveSrvUri(serverConfig.mongodbUri);
      return mongoose.connect(uri, {
        bufferCommands: false
      });
    })();
  }

  cache.conn = await cache.promise;
  return cache.conn;
}
