# Jacky UI/UX Skills

Portable layout instructions for AI agents. `jacky-saas-layout` organizes SaaS and application interfaces using an existing UI kit. It has no runtime dependencies and requires no particular framework, backend, repository, or issue tracker.

The rules cover navigation, headers, tabs, action hierarchy, filters, tables, container sizing, and responsive behavior. Component appearance remains the responsibility of the selected library and theme.

## Install

Clone this repository into a separate directory. If access is restricted, use Git credentials with read access:

```shell
git clone https://github.com/Jacky09/Jacky-UI-UX-Skills.git
```

Copy the complete `skills/jacky-saas-layout` directory into the agent's supported skills directory. For a Codex project installation, the destination is `.agents/skills/jacky-saas-layout` under that project's root. For a user installation, use the supported user-level skills directory. Inspect an existing installation before replacing it.

Keep `SKILL.md`, `references/`, `assets/`, and `agents/` together. See the [official skill discovery documentation](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) for supported locations. If the skill does not appear in the agent interface, reload that interface.

## Use

```text
$jacky-saas-layout Review this records page. Give specific corrections for the header, tabs, filters, and table while preserving the existing components and theme.
```

Use "Build" or "Fix" instead of "Review" for implementation. The skill follows applicable application instructions and uses the product's terminology and locale for visible labels. A project that restricts allowed skills must explicitly permit it.

Projects without a typography system can use the [fallback scale and stylesheet](skills/jacky-saas-layout/references/typography.md). It works with a system font or a font loaded by the application.

Start at [SKILL.md](skills/jacky-saas-layout/SKILL.md). For updates, inspect local changes, fetch the desired repository revision, and copy the complete updated skill directory. Installation does not subscribe existing copies to automatic updates.

## Validate the package

```shell
node scripts/check.mjs
```

The check validates metadata, English text, relative links and heading anchors, portability, and a complete isolated installation. Skill discovery in the agent interface and visual acceptance of a product screen are separate checks.
