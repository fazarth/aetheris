# ADR 0002 — Modular Monolith

## Status

Accepted

## Context

Aetheris must remain simple to run and reason about while staying extensible. A premature microservices split would add operational cost without product need (and microservices are out of scope).

## Decision

Implement Aetheris as a **modular monolith**: one deployable CLI package with clear internal modules and Clean Architecture layers.

## Consequences

- Positive: single install, simple debugging, clear module boundaries  
- Negative: discipline required to avoid a “ball of mud”; future package split may be needed if publish surfaces diverge  

## Alternatives

- Microservices — rejected (out of scope, unnecessary)  
- Multi-package monorepo from day one — deferred until pain is real  
