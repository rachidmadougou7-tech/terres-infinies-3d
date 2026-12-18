extends Camera3D

@export var move_speed: float = 18.0
@export var look_sensitivity: float = 0.003
@export var min_pitch: float = -1.35
@export var max_pitch: float = 0.15

var _dragging := false
var _last_touch := Vector2.ZERO
var _touch_look := false

func _ready() -> void:
    current = true
    rotation.x = -0.35
    position = Vector3(0.0, 24.0, 34.0)

func _process(delta: float) -> void:
    var direction := Vector3.ZERO
    if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
        direction.z -= 1.0
    if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
        direction.z += 1.0
    if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
        direction.x -= 1.0
    if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
        direction.x += 1.0
    if Input.is_key_pressed(KEY_SPACE):
        direction.y += 1.0
    if Input.is_key_pressed(KEY_CTRL):
        direction.y -= 1.0
    if direction.length_squared() > 0.0:
        var basis_direction := global_transform.basis * direction.normalized()
        global_position += basis_direction * move_speed * delta

func _unhandled_input(event: InputEvent) -> void:
    if event is InputEventScreenTouch:
        _dragging = event.pressed
        _last_touch = event.position
        _touch_look = event.pressed
    elif event is InputEventScreenDrag and _touch_look:
        var delta := event.position - _last_touch
        _last_touch = event.position
        _rotate_view(delta)
    elif event is InputEventMouseButton:
        if event.button_index == MOUSE_BUTTON_RIGHT:
            _dragging = event.pressed
        elif event.button_index == MOUSE_BUTTON_WHEEL_UP and event.pressed:
            position += -global_transform.basis.z * 2.0
        elif event.button_index == MOUSE_BUTTON_WHEEL_DOWN and event.pressed:
            position += global_transform.basis.z * 2.0
    elif event is InputEventMouseMotion and _dragging:
        _rotate_view(event.relative)

func _rotate_view(delta: Vector2) -> void:
    rotation.y -= delta.x * look_sensitivity
    rotation.x = clampf(rotation.x - delta.y * look_sensitivity, min_pitch, max_pitch)
