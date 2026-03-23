export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export const sampleNotes: Note[] = [
  {
    id: '1',
    title: 'Getting Started with NoteDown',
    content: '# Welcome to NoteDown\n\nNoteDown is a clean, distraction-free markdown editor with **real-time preview**.\n\n## Features\n\n- Split-view editing with live preview\n- Formatting toolbar for quick markdown insertion\n- Organize notes in the sidebar\n- Clean, minimal interface\n\n## Markdown Basics\n\nYou can write **bold text**, *italic text*, and `inline code`.\n\n```javascript\nconst greeting = "Hello, NoteDown!"\nconsole.log(greeting)\n```\n\n> "The art of writing is the art of discovering what you believe." — Gustave Flaubert\n\nEnjoy writing!',
    createdAt: new Date('2026-03-20T09:00:00'),
    updatedAt: new Date('2026-03-23T10:30:00'),
  },
  {
    id: '2',
    title: 'Project Roadmap Q2 2026',
    content: '# Project Roadmap — Q2 2026\n\n## April\n\n- [ ] Finalize API design for v3.0\n- [ ] Complete user research interviews\n- [ ] Set up staging environment\n\n## May\n\n- [ ] Begin frontend refactor\n- [ ] Implement new authentication flow\n- [ ] Launch beta testing program\n\n## June\n\n- [ ] Performance optimization sprint\n- [ ] Documentation overhaul\n- [ ] Public release of v3.0\n\n---\n\n### Key Metrics\n\n| Metric | Target | Current |\n|--------|--------|---------|\n| Load Time | < 1.5s | 2.3s |\n| Test Coverage | > 85% | 72% |\n| User Satisfaction | > 4.5 | 4.2 |\n\n*Last updated: March 23, 2026*',
    createdAt: new Date('2026-03-18T14:00:00'),
    updatedAt: new Date('2026-03-22T16:45:00'),
  },
  {
    id: '3',
    title: 'Meeting Notes — Design Review',
    content: '# Design Review Meeting\n\n**Date:** March 21, 2026  \n**Attendees:** Sarah Chen, Marcus Rivera, Priya Patel\n\n## Discussion Points\n\n### 1. Navigation Redesign\n\nSarah presented the new sidebar navigation concept. Key changes:\n\n- Collapsible sections for better organization\n- Quick-access favorites pinned to top\n- Search integrated into the sidebar header\n\n### 2. Color System Update\n\nMarcus proposed moving to a **slate-based** neutral palette:\n\n```css\n--primary: hsl(215, 25%, 27%);\n--muted: hsl(210, 15%, 95%);\n--accent: hsl(215, 70%, 50%);\n```\n\n### 3. Action Items\n\n1. Sarah to deliver final mockups by **March 28**\n2. Marcus to update the design tokens\n3. Priya to conduct accessibility audit\n\n> Overall consensus: the new direction feels more professional and focused.',
    createdAt: new Date('2026-03-21T11:00:00'),
    updatedAt: new Date('2026-03-21T12:30:00'),
  },
  {
    id: '4',
    title: 'Reading List — March 2026',
    content: '# Reading List\n\n## Currently Reading\n\n📖 **"Thinking in Systems"** by Donella Meadows  \nA primer on systems thinking. Halfway through — the chapter on leverage points is excellent.\n\n## Up Next\n\n- *"The Design of Everyday Things"* by Don Norman\n- *"Refactoring UI"* by Adam Wathan & Steve Schoger\n- *"Staff Engineer"* by Will Larson\n\n## Finished This Month\n\n- ~~"Atomic Habits" by James Clear~~ ⭐⭐⭐⭐⭐\n- ~~"The Pragmatic Programmer" by Hunt & Thomas~~ ⭐⭐⭐⭐\n\n---\n\n### Favorite Quote\n\n> "Remember, always, that everything you know, and everything everyone knows, is only a model."  \n> — Donella Meadows',
    createdAt: new Date('2026-03-15T08:00:00'),
    updatedAt: new Date('2026-03-20T19:00:00'),
  },
  {
    id: '5',
    title: 'Quick Reference — Git Commands',
    content: '# Git Quick Reference\n\n## Everyday Commands\n\n```bash\n# Check status\ngit status\n\n# Stage and commit\ngit add .\ngit commit -m "feat: add new feature"\n\n# Push to remote\ngit push origin main\n```\n\n## Branching\n\n```bash\n# Create and switch to new branch\ngit checkout -b feature/new-thing\n\n# Merge branch into main\ngit checkout main\ngit merge feature/new-thing\n\n# Delete branch\ngit branch -d feature/new-thing\n```\n\n## Useful Aliases\n\n```bash\ngit config --global alias.co checkout\ngit config --global alias.br branch\ngit config --global alias.st status\ngit config --global alias.lg "log --oneline --graph --all"\n```\n\n## Commit Message Convention\n\n| Prefix | Usage |\n|--------|-------|\n| `feat:` | New feature |\n| `fix:` | Bug fix |\n| `docs:` | Documentation |\n| `refactor:` | Code refactor |\n| `test:` | Tests |',
    createdAt: new Date('2026-03-10T10:00:00'),
    updatedAt: new Date('2026-03-19T14:20:00'),
  },
];
