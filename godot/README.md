# Terres Infinies 3D — Godot migration

This directory starts the Godot 4 migration on the isolated `godot-migration` branch.

## Current scope
- Godot 4 project and main scene.
- Procedural terrain chunks streamed around the free camera.
- Multi-scale terrain noise, river depressions, dry lowlands and mountain ridges.
- Vertex-colour biomes, procedural sky, directional light, water plane and simple trees.
- Basic keyboard and touch-drag camera controls.

## Important
This is the first engine-migration milestone, not a complete port of every feature from the Three.js game. Existing gameplay systems (player character, combat/enemies, harvesting, inventory, progression, audio and save data) still need to be ported and tested before replacing the current game.

The Cloudflare Preview remains unchanged until a Godot Web export has been built and validated. Production remains untouched.
