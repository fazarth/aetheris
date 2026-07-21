# ADR 0004 — Handlebars Templates

## Status

Accepted

## Context

Project generation needs file templating with variables, partials, and low risk of arbitrary code execution.

## Decision

Use **Handlebars** as the template engine for generator packs under `templates/`.

## Consequences

- Positive: mature, logic-less by default, partials, widely known  
- Negative: less type-safe than TS-based AST generators; complex logic should stay out of templates  

## Alternatives

- EJS — allows JS execution in templates (higher risk)  
- Custom string replace — too weak for multi-file packs  
- Hygen/Cookiecutter as runtime dependency — heavier; can reassess later  
