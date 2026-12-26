# Repeats

### R1. A link not in facts.json
- match: `facts\.json|untraceable`
- seen: 2
- caught by: check.mjs `links`

### R2. Dead scroll
- match: `dead[- ]scroll|nothing moves`
- seen: 1
- caught by: check.mjs `flow`

### R3. Broken pattern
- match: `(unclosed`
- seen: 0
- caught by: nowhere
