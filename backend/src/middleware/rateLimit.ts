import { Elysia } from 'elysia';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

// Clean up map every hour to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitMap.entries()) {
    if (record.resetTime < now) {
      rateLimitMap.delete(ip);
    }
  }
}, 3600000);

export const rateLimiter = new Elysia()
  .onRequest(({ request, set }) => {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const windowMs = 60000; // 1 minute
    const limit = 10; // RPM
    
    let record = rateLimitMap.get(ip);
    
    if (!record || record.resetTime < now) {
      record = { count: 0, resetTime: now + windowMs };
    }
    
    record.count++;
    rateLimitMap.set(ip, record);
    
    if (record.count > limit) {
      set.status = 429;
      return { error: 'Too Many Requests', message: 'Maximum 10 requests per minute allowed.' };
    }
  });
