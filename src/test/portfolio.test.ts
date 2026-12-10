import { describe, expect, it } from 'vitest';
import { internship, projects, filterProjects, profilePhoto } from '@/lib/portfolio';
describe('Confirmed portfolio information', () => {
 it('keeps the confirmed 120 training hours', () => { expect(internship.hours).toBe(120); });
 it('keeps the confirmed A grade', () => { expect(internship.grade).toBe('A'); });
 it('keeps the internship start date', () => { expect(internship.start).toBe('2026-06-01'); });
 it('keeps the internship completion date', () => { expect(internship.end).toBe('2026-08-11'); });
 it('includes all six supplied projects', () => { expect(projects).toHaveLength(6); });
 it('filters AI and ML projects without showing other categories', () => { expect(filterProjects('AI & ML').map(p => p.id)).toEqual(['plant']); });
 it('shows both generative AI projects', () => { expect(filterProjects('Generative AI').map(p => p.id)).toEqual(['chatbot', 'mcp']); });
 it("serves the profile photo from the app's own media storage", () => { expect(profilePhoto.src).toContain('/__l5e/assets-v1/'); expect(profilePhoto.src).not.toContain('postimg.cc'); });
});
