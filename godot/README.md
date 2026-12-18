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


## Player milestone (in progress)
- Third-person `CharacterBody3D` controller and follow camera.
- Touch controls: drag on the left side to move, drag on the right side to look; keyboard controls remain available.
- GLB character slot exposed as `character_model` in the player controller. When a rigged GLB is assigned, the controller searches its hierarchy for an `AnimationPlayer` and maps animation names containing idle, walk, run/sprint and jump/fall.
- Until the final GLB is available, the scene shows a simple capsule placeholder. This is not the final character model.
- Character model generation is currently blocked by the connected 3D service's plan requirement. No paid generation or subscription was started.
- This player integration is code-only at this stage; it has not been compiled or tested in Godot or on iPhone.
