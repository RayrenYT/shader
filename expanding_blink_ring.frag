// SFML GLSL 1.20 fragment shader
// Draws a blinking ring inside the current CircleShape bounds.
// Use with sf::Shader::setUniform* (or setParameter in older SFML).

uniform vec2 u_resolution;   // CircleShape local size in pixels (width, height)
uniform float u_time;        // Time in seconds
uniform float u_radius;      // Current ring radius in normalized space [0..0.5]
uniform float u_thickness;   // Ring thickness in normalized space (e.g. 0.02)
uniform float u_softness;    // Edge softness (e.g. 0.004)
uniform float u_blinkSpeed;  // Blinks per second multiplier
uniform vec4 u_color;        // RGBA ring color

void main()
{
    // Convert pixel coords to normalized UV in [0..1].
    vec2 uv = gl_FragCoord.xy / u_resolution;

    // Recenter to [-0.5..0.5] so ring origin is in the center.
    vec2 p = uv - vec2(0.5, 0.5);

    // Preserve circular shape when object is not square.
    p.x *= u_resolution.x / u_resolution.y;

    float dist = length(p);

    // Ring alpha profile around desired radius.
    float inner = smoothstep(u_radius - u_thickness - u_softness,
                             u_radius - u_thickness,
                             dist);
    float outer = 1.0 - smoothstep(u_radius,
                                   u_radius + u_softness,
                                   dist);
    float ringMask = inner * outer;

    // Blinking modulation: [0..1].
    float blink = 0.5 + 0.5 * sin(u_time * 6.2831853 * u_blinkSpeed);

    // Final color with animated alpha.
    vec4 color = u_color;
    color.a *= ringMask * blink;

    gl_FragColor = color;
}
