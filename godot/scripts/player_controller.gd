extends CharacterBody3D

@export var walk_speed: float = 4.5
@export var run_speed: float = 7.0
@export var jump_velocity: float = 4.8
@export var acceleration: float = 14.0
@export var character_model: PackedScene
@export var camera_sensitivity: float = 0.004

@onready var camera_pivot: Node3D = $CameraPivot
@onready var camera: Camera3D = $CameraPivot/Camera3D
@onready var placeholder: MeshInstance3D = $Visual/Placeholder

var _animation_player: AnimationPlayer
var _active_animation := ""
var _touch_move_id := -1
var _touch_look_id := -1
var _move_origin := Vector2.ZERO
var _move_vector := Vector2.ZERO
var _last_look := Vector2.ZERO
var _gravity: float = float(ProjectSettings.get_setting("physics/3d/default_gravity"))

func _ready() -> void:
    _setup_input_actions()
    camera.current = true
    camera_pivot.position = Vector3(0.0, 1.55, 0.0)
    camera.position = Vector3(0.0, 2.0, 6.2)
    camera.look_at(camera_pivot.global_position, Vector3.UP)
    if character_model != null:
        var model := character_model.instantiate()
        $Visual.add_child(model)
        placeholder.visible = false
        _animation_player = _find_animation_player(model)
    _play_for_state("idle")

func _physics_process(delta: float) -> void:
    var input_vector := Input.get_vector("move_left", "move_right", "move_forward", "move_back")
    if _move_vector.length() > 0.08:
        input_vector = _move_vector

    var camera_forward := -camera_pivot.global_transform.basis.z
    camera_forward.y = 0.0
    camera_forward = camera_forward.normalized()
    var camera_right := camera_pivot.global_transform.basis.x
    camera_right.y = 0.0
    camera_right = camera_right.normalized()
    var direction := (camera_right * input_vector.x + camera_forward * -input_vector.y).normalized()

    var moving := direction.length_squared() > 0.001
    var running := Input.is_action_pressed("run")
    var target_speed := run_speed if running else walk_speed
    var horizontal := Vector3(velocity.x, 0.0, velocity.z)
    var target_velocity := direction * target_speed if moving else Vector3.ZERO
    horizontal = horizontal.move_toward(target_velocity, acceleration * delta)
    velocity.x = horizontal.x
    velocity.z = horizontal.z

    if not is_on_floor():
        velocity.y -= _gravity * delta
    elif Input.is_action_just_pressed("jump"):
        velocity.y = jump_velocity

    if moving:
        var target_angle := atan2(direction.x, direction.z)
        $Visual.rotation.y = lerp_angle($Visual.rotation.y, target_angle, minf(10.0 * delta, 1.0))

    move_and_slide()

    if not is_on_floor():
        _play_for_state("jump")
    elif moving:
        _play_for_state("run" if running else "walk")
    else:
        _play_for_state("idle")

func _unhandled_input(event: InputEvent) -> void:
    if event is InputEventScreenTouch:
        if event.pressed:
            if event.position.x < get_viewport_rect().size.x * 0.48 and _touch_move_id == -1:
                _touch_move_id = event.index
                _move_origin = event.position
                _move_vector = Vector2.ZERO
            elif _touch_look_id == -1:
                _touch_look_id = event.index
                _last_look = event.position
        else:
            if event.index == _touch_move_id:
                _touch_move_id = -1
                _move_vector = Vector2.ZERO
            if event.index == _touch_look_id:
                _touch_look_id = -1
    elif event is InputEventScreenDrag:
        if event.index == _touch_move_id:
            var offset := event.position - _move_origin
            _move_vector = Vector2(
                clampf(offset.x / 72.0, -1.0, 1.0),
                clampf(offset.y / 72.0, -1.0, 1.0)
            )
        elif event.index == _touch_look_id:
            var look_delta := event.position - _last_look
            _last_look = event.position
            _rotate_camera(look_delta)
    elif event is InputEventMouseMotion and Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT):
        _rotate_camera(event.relative)

func _rotate_camera(delta: Vector2) -> void:
    camera_pivot.rotation.y -= delta.x * camera_sensitivity
    camera_pivot.rotation.x = clampf(
        camera_pivot.rotation.x - delta.y * camera_sensitivity,
        deg_to_rad(-55.0),
        deg_to_rad(25.0)
    )

func _find_animation_player(root: Node) -> AnimationPlayer:
    if root is AnimationPlayer:
        return root
    for child in root.get_children():
        var found := _find_animation_player(child)
        if found != null:
            return found
    return null

func _play_for_state(state: String) -> void:
    if _animation_player == null:
        return
    var names := _animation_player.get_animation_list()
    var selected := ""
    for animation_name in names:
        var lower_name := animation_name.to_lower()
        if state == "idle" and ("idle" in lower_name or "stand" in lower_name):
            selected = animation_name
            break
        if state == "walk" and "walk" in lower_name:
            selected = animation_name
            break
        if state == "run" and ("run" in lower_name or "sprint" in lower_name):
            selected = animation_name
            break
        if state == "jump" and ("jump" in lower_name or "fall" in lower_name):
            selected = animation_name
            break
    if selected == "" and state != "idle":
        _play_for_state("idle")
        return
    if selected != "" and selected != _active_animation:
        _active_animation = selected
        _animation_player.play(selected)

func _setup_input_actions() -> void:
    _add_key_action("move_forward", KEY_W)
    _add_key_action("move_back", KEY_S)
    _add_key_action("move_left", KEY_A)
    _add_key_action("move_right", KEY_D)
    _add_key_action("run", KEY_SHIFT)
    _add_key_action("jump", KEY_SPACE)

func _add_key_action(action_name: String, key: Key) -> void:
    if not InputMap.has_action(action_name):
        InputMap.add_action(action_name)
    var key_event := InputEventKey.new()
    key_event.physical_keycode = key
    if not InputMap.action_has_event(action_name, key_event):
        InputMap.action_add_event(action_name, key_event)
