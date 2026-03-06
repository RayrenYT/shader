// Пример применения expanding_blink_ring.frag в SFML
#include <SFML/Graphics.hpp>

int main()
{
    sf::RenderWindow window(sf::VideoMode(800, 600), "Blink Ring");
    window.setFramerateLimit(60);

    sf::CircleShape circle(140.f);
    circle.setPosition(260.f, 160.f);
    circle.setFillColor(sf::Color::White); // нужен непрозрачный fill для рендера шейдера

    sf::Shader shader;
    if (!shader.loadFromFile("expanding_blink_ring.frag", sf::Shader::Fragment))
        return 1;

    sf::Clock clock;

    while (window.isOpen())
    {
        sf::Event e;
        while (window.pollEvent(e))
            if (e.type == sf::Event::Closed)
                window.close();

        float t = clock.getElapsedTime().asSeconds();

        // Радиус кольца растет циклически от центра к краю [0..0.5]
        float radius = fmod(t * 0.25f, 0.5f);

        float diameter = circle.getRadius() * 2.f;
        shader.setUniform("u_resolution", sf::Glsl::Vec2(diameter, diameter));
        shader.setUniform("u_time", t);
        shader.setUniform("u_radius", radius);
        shader.setUniform("u_thickness", 0.035f);
        shader.setUniform("u_softness", 0.006f);
        shader.setUniform("u_blinkSpeed", 4.5f);
        shader.setUniform("u_color", sf::Glsl::Vec4(0.2f, 0.85f, 1.f, 1.f));

        window.clear(sf::Color(10, 10, 16));
        window.draw(circle, &shader);
        window.display();
    }

    return 0;
}
