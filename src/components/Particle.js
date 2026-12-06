import React from "react";
import Particles from "react-tsparticles";
import {loadSlim} from "tsparticles-slim";

// react-tsparticles 2.x с бандлом slim: только нужные плагины, поэтому сборка
// весит меньше, чем на старой 1.42. Фон рисуется на canvas, на мобильных
// частиц меньше, а при prefers-reduced-motion анимация отключается.
const DESKTOP = 110;
const MOBILE = 30;

function prefersReducedMotion() {
    return typeof window !== "undefined"
        && window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Particle() {
    const reduced = prefersReducedMotion();
    const mobile = typeof window !== "undefined" && window.innerWidth < 768;

    if (reduced) return null;

    return (
        <Particles
            id="tsparticles"
            init={async (engine) => {
                await loadSlim(engine);
            }}
            options={{
                particles: {
                    number: {
                        value: mobile ? MOBILE : DESKTOP,
                        density: {enable: true, area: 1500},
                    },
                    links: {enable: false, opacity: 0.03},
                    move: {direction: "right", speed: 0.05},
                    size: {value: 1},
                    opacity: {anim: {enable: true, speed: 1, opacity_min: 0.05}},
                },
                interactivity: {
                    events: {onClick: {enable: true, mode: "push"}},
                    modes: {push: {quantity: 1}},
                },
                detectRetina: true,
            }}
        />
    );
}

export default Particle;
