import { errorStack, errorStatus, toError } from './errors';

describe('toError', () => {
  it('returns Error instances unchanged', () => {
    const err = new Error('boom');
    expect(toError(err)).toBe(err);
  });

  it('wraps non-Error values', () => {
    expect(toError('boom').message).toBe('boom');
    expect(toError(undefined).message).toBe('undefined');
  });
});

describe('errorStatus', () => {
  it('reads the status of a failed HTTP response', () => {
    expect(errorStatus({ response: { status: 429 } })).toBe(429);
  });

  it('returns undefined when there is no response', () => {
    // Errors thrown before a response is received (DNS, timeout, socket reset)
    // must not blow up the retry logic that inspects the status.
    expect(errorStatus(new Error('ECONNRESET'))).toBeUndefined();
    expect(errorStatus(undefined)).toBeUndefined();
    expect(errorStatus(null)).toBeUndefined();
  });
});

describe('errorStack', () => {
  it('returns a string even for non-Error values', () => {
    expect(typeof errorStack('boom')).toBe('string');
    expect(errorStack(new Error('boom'))).toContain('boom');
  });
});
