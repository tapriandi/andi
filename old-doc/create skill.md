Create all six specialized Claude Skills for Farm Island.

Before creating them, review the project architecture and GAME_DESIGN\_[DOCUMENT.md](http://DOCUMENT.md).

Create:

1. .claude/skills/3d-world-architect/[SKILL.md](http://SKILL.md)
2. .claude/skills/game-systems-engineer/[SKILL.md](http://SKILL.md)
3. .claude/skills/game-ui-ux/[SKILL.md](http://SKILL.md)
4. .claude/skills/lowpoly-3d-art/[SKILL.md](http://SKILL.md)
5. .claude/skills/webgl-performance/[SKILL.md](http://SKILL.md)
6. .claude/skills/game-qa/[SKILL.md](http://SKILL.md)

Each Skill must contain:

- YAML frontmatter with a clear name and description.
- When the skill should be used.
- Technical responsibilities.
- Architectural constraints.
- Recommended implementation patterns.
- Code quality standards.
- Common mistakes to avoid.
- Testing and verification requirements.
- Definition of done.

Make each Skill specialized and actionable.

Avoid duplicating the entire project documentation in every Skill.

Ensure the instructions are compatible with the existing project stack and architecture.

Do not create fictional APIs or assume unavailable packages.

After creation, verify all six files and explain when Claude should use each Skill.