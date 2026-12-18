extends Node3D

const CHUNK_SIZE := 96.0
const GRID_RESOLUTION := 28
const LOAD_RADIUS := 2
const TREE_SPACING := 7.5

var terrain_noise := FastNoiseLite.new()
var detail_noise := FastNoiseLite.new()
var climate_noise := FastNoiseLite.new()
var loaded_chunks: Dictionary = {}
var camera: Camera3D
var player: CharacterBody3D
var terrain_material: StandardMaterial3D

func _ready() -> void:
    _configure_noise()
    _create_environment()
    _create_player()
    _create_water()
    _update_chunks()

func _process(_delta: float) -> void:
    _update_chunks()

func _configure_noise() -> void:
    terrain_noise.seed = 1847
    terrain_noise.noise_type = FastNoiseLite.TYPE_SIMPLEX
    terrain_noise.frequency = 0.006
    terrain_noise.fractal_octaves = 4
    terrain_noise.fractal_lacunarity = 2.0
    terrain_noise.fractal_gain = 0.48

    detail_noise.seed = 912
    detail_noise.noise_type = FastNoiseLite.TYPE_SIMPLEX
    detail_noise.frequency = 0.035
    detail_noise.fractal_octaves = 3

    climate_noise.seed = 4401
    climate_noise.noise_type = FastNoiseLite.TYPE_SIMPLEX
    climate_noise.frequency = 0.0025

    terrain_material = StandardMaterial3D.new()
    terrain_material.vertex_color_use_as_albedo = true
    terrain_material.roughness = 1.0
    terrain_material.cull_mode = BaseMaterial3D.CULL_DISABLED

func _create_environment() -> void:
    var world_env := WorldEnvironment.new()
    var environment := Environment.new()
    environment.background_mode = Environment.BG_SKY
    var sky := Sky.new()
    var sky_material := ProceduralSkyMaterial.new()
    sky_material.sky_top_color = Color(0.12, 0.34, 0.62)
    sky_material.sky_horizon_color = Color(0.62, 0.78, 0.88)
    sky_material.ground_bottom_color = Color(0.12, 0.15, 0.18)
    sky_material.ground_horizon_color = Color(0.55, 0.65, 0.68)
    sky.sky_material = sky_material
    environment.sky = sky
    environment.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
    environment.ambient_light_energy = 0.65
    environment.tonemap_mode = Environment.TONE_MAPPER_FILMIC
    world_env.environment = environment
    add_child(world_env)

    var sun := DirectionalLight3D.new()
    sun.rotation_degrees = Vector3(-48.0, -32.0, 0.0)
    sun.light_energy = 1.15
    sun.shadow_enabled = true
    add_child(sun)

func _create_player() -> void:
    var player_scene := load("res://scenes/player.tscn") as PackedScene
    if player_scene == null:
        push_error("Player scene not found: res://scenes/player.tscn")
        return
    player = player_scene.instantiate() as CharacterBody3D
    player.position = Vector3(0.0, _height_at(0.0, 0.0) + 0.1, 0.0)
    add_child(player)
    camera = player.get_node("CameraPivot/Camera3D") as Camera3D

func _create_water() -> void:
    var water := MeshInstance3D.new()
    var plane := PlaneMesh.new()
    plane.size = Vector2(2400.0, 2400.0)
    water.mesh = plane
    water.position.y = -1.5
    var material := StandardMaterial3D.new()
    material.albedo_color = Color(0.035, 0.27, 0.39, 0.88)
    material.roughness = 0.28
    material.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
    water.material_override = material
    add_child(water)

func _smoothstep(edge0: float, edge1: float, value: float) -> float:
    var t := clampf((value - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)

func _height_at(x: float, z: float) -> float:
    var broad := terrain_noise.get_noise_2d(x, z)
    var detail := detail_noise.get_noise_2d(x, z)
    var climate := climate_noise.get_noise_2d(x, z)
    var height := 10.0 + broad * 18.0 + detail * 2.2

    # A narrow, gently sloped river valley.
    var river_signal := terrain_noise.get_noise_2d(x + 5300.0, z - 1100.0)
    if river_signal > 0.43 and river_signal < 0.57:
        height = height * 0.18 + 0.22

    # Broad dry lowlands and high rocky mountain zones.
    var desert := _smoothstep(0.22, 0.40, climate) * (1.0 - _smoothstep(0.46, 0.54, climate))
    height = lerpf(height, 0.12 + detail * 0.08, desert)
    var mountain := _smoothstep(0.69, 0.82, climate)
    var ridge := 1.0 - absf(terrain_noise.get_noise_2d(x * 0.45, z * 0.45))
    var peaks := 10.0 + ridge * 24.0 + detail * 1.5
    height = lerpf(height, peaks, mountain)

    var sea := 1.0 - _smoothstep(-0.64, -0.42, climate)
    return lerpf(height, -1.3, sea)

func _biome_color(x: float, z: float, height: float) -> Color:
    var climate := climate_noise.get_noise_2d(x, z)
    if height > 27.0:
        return Color(0.78, 0.82, 0.84) # snow / pale rock
    if climate > 0.30:
        return Color(0.69, 0.57, 0.34) # dry earth
    if height > 17.0:
        return Color(0.39, 0.40, 0.35) # rock
    if climate < -0.15:
        return Color(0.20, 0.39, 0.22) # forest floor
    return Color(0.34, 0.55, 0.29) # grass

func _update_chunks() -> void:
    if camera == null:
        return
    var center_x := floori(camera.global_position.x / CHUNK_SIZE)
    var center_z := floori(camera.global_position.z / CHUNK_SIZE)
    var needed: Dictionary = {}

    for cx in range(center_x - LOAD_RADIUS, center_x + LOAD_RADIUS + 1):
        for cz in range(center_z - LOAD_RADIUS, center_z + LOAD_RADIUS + 1):
            var key := Vector2i(cx, cz)
            needed[key] = true
            if not loaded_chunks.has(key):
                loaded_chunks[key] = _build_chunk(cx, cz)

    for key in loaded_chunks.keys():
        if not needed.has(key):
            var old_chunk: Node3D = loaded_chunks[key]
            remove_child(old_chunk)
            old_chunk.queue_free()
            loaded_chunks.erase(key)

func _build_chunk(cx: int, cz: int) -> Node3D:
    var chunk := Node3D.new()
    chunk.name = "Terrain_%d_%d" % [cx, cz]
    add_child(chunk)

    var surface := SurfaceTool.new()
    surface.begin(Mesh.PRIMITIVE_TRIANGLES)
    var step := CHUNK_SIZE / float(GRID_RESOLUTION)

    for z in range(GRID_RESOLUTION + 1):
        for x in range(GRID_RESOLUTION + 1):
            var wx := float(cx) * CHUNK_SIZE + float(x) * step
            var wz := float(cz) * CHUNK_SIZE + float(z) * step
            var wy := _height_at(wx, wz)
            surface.set_color(_biome_color(wx, wz, wy))
            surface.set_uv(Vector2(float(x) / GRID_RESOLUTION, float(z) / GRID_RESOLUTION))
            surface.add_vertex(Vector3(wx, wy, wz))

    # Add indices only after all vertices exist in the SurfaceTool.
    for z in range(GRID_RESOLUTION):
        for x in range(GRID_RESOLUTION):
            var a := z * (GRID_RESOLUTION + 1) + x
            var b := a + 1
            var c := a + GRID_RESOLUTION + 1
            var d := c + 1
            surface.add_index(a)
            surface.add_index(c)
            surface.add_index(b)
            surface.add_index(b)
            surface.add_index(c)
            surface.add_index(d)

    surface.generate_normals()
    var mesh_instance := MeshInstance3D.new()
    var terrain_mesh := surface.commit()
    mesh_instance.mesh = terrain_mesh
    mesh_instance.material_override = terrain_material
    chunk.add_child(mesh_instance)

    var terrain_body := StaticBody3D.new()
    terrain_body.name = "TerrainCollision"
    var terrain_collision := CollisionShape3D.new()
    terrain_collision.shape = terrain_mesh.create_trimesh_shape()
    terrain_body.add_child(terrain_collision)
    chunk.add_child(terrain_body)

    _add_chunk_trees(chunk, cx, cz)
    return chunk

func _add_chunk_trees(chunk: Node3D, cx: int, cz: int) -> void:
    var rng := RandomNumberGenerator.new()
    rng.seed = hash(Vector2i(cx, cz)) + 7781
    var trunk_mesh := CylinderMesh.new()
    trunk_mesh.top_radius = 0.18
    trunk_mesh.bottom_radius = 0.30
    trunk_mesh.height = 3.8
    var crown_mesh := SphereMesh.new()
    crown_mesh.radius = 1.8
    crown_mesh.height = 3.6

    var trunk_material := StandardMaterial3D.new()
    trunk_material.albedo_color = Color(0.28, 0.16, 0.09)
    var crown_material := StandardMaterial3D.new()
    crown_material.albedo_color = Color(0.10, 0.34, 0.15)

    for i in range(38):
        var x := float(cx) * CHUNK_SIZE + rng.randf_range(5.0, CHUNK_SIZE - 5.0)
        var z := float(cz) * CHUNK_SIZE + rng.randf_range(5.0, CHUNK_SIZE - 5.0)
        var climate := climate_noise.get_noise_2d(x, z)
        var height := _height_at(x, z)
        if climate > 0.25 or height < 1.0 or height > 24.0:
            continue
        if rng.randf() < 0.28:
            continue
        var tree := Node3D.new()
        tree.position = Vector3(x, height, z)
        tree.rotation.y = rng.randf_range(0.0, TAU)
        var trunk := MeshInstance3D.new()
        trunk.mesh = trunk_mesh
        trunk.material_override = trunk_material
        trunk.position.y = 1.9
        tree.add_child(trunk)
        var crown := MeshInstance3D.new()
        crown.mesh = crown_mesh
        crown.material_override = crown_material
        crown.position.y = 4.5
        crown.scale = Vector3(1.0, 1.15, 1.0)
        tree.add_child(crown)
        chunk.add_child(tree)
