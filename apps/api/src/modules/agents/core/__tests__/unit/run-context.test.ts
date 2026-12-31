import { describe, it, expect } from 'bun:test';
import { peoplePreamble } from '../../prompt/run-context';

describe('peoplePreamble', () => {
  it('names the assignee with their handle and does not tell the agent to mention them', () => {
    const text = peoplePreamble({ assignee: { name: 'Ann', username: 'ann' } });
    expect(text).toContain('## People');
    expect(text).toContain('The issue is assigned to Ann (@ann), the person responsible for it.');
    expect(text).toContain('To mention a person in a comment, write their @username.');
    expect(text).not.toContain('Mention the assignee');
  });

  it('names an assignee without a handle by name only', () => {
    const text = peoplePreamble({ assignee: { name: 'Ann', username: null } });
    expect(text).toContain('The issue is assigned to Ann, the person responsible for it.');
    expect(text).not.toContain('(@');
    expect(text).not.toContain('Mention the assignee');
  });

  it('names who asked under its own heading', () => {
    const text = peoplePreamble({ requester: { name: 'Bob', username: 'bob' } });
    expect(text.startsWith('## Who asked\nBob (@bob) asked you.\n')).toBe(true);
    expect(text).toContain('To mention a person in a comment, write their @username.');
  });

  it('lists the other people the text mentioned', () => {
    const text = peoplePreamble({ mentioned: ['cy', 'di'] });
    expect(text).toContain('## People');
    expect(text).toContain('Also mentioned: @cy, @di.');
  });

  it('is empty when no one is known', () => {
    expect(peoplePreamble({})).toBe('');
  });
});
