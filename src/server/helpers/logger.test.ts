import { Hono } from 'hono';
import { describe, expect, vi } from 'vitest';
import { logger } from './logger';
import { createModTest } from '../test-harness';

// Test-only HTTP permission and settings. No production manifest, real credentials,
// or network call is needed to exercise the shared logger's real entry point.
const host = 'logger-example.supabase.co';
const test = createModTest({
  appFactory: () => new Hono(),
  devvitConfig: {
    permissions: { http: { enable: true, domains: [host] } },
    settings: {
      global: {
        supabaseUrl: { type: 'string' },
        supabaseServiceKey: { type: 'string', isSecret: true },
      },
    },
  },
});

describe('remote logger URL', () => {
  for (const suffix of ['', '/', '///']) {
    test(`posts to the canonical REST path for suffix "${suffix}"`, async ({ configure, http }) => {
      configure({
        supabaseUrl: `https://${host}${suffix}`,
        supabaseServiceKey: 'offline-test-key',
      });
      http.stub(host, new Response(null, { status: 201 }));

      logger('test-module').info('test message', { postId: 't3_test' });

      await vi.waitFor(() => expect(http.callsTo(host)).toHaveLength(1));
      const call = http.callsTo(host)[0];
      if (!call) throw new Error('Expected one remote log request');
      expect(call.url).toBe(`https://${host}/rest/v1/bot_logs`);
      expect(call.method).toBe('POST');
      expect(call.headers.authorization).toBe('Bearer offline-test-key');
      expect(call.headers.apikey).toBe('offline-test-key');
      expect(call.json).toEqual({
        level: 'info',
        module: 'test-module',
        message: 'test message',
        post_id: 't3_test',
      });
    });
  }
});
