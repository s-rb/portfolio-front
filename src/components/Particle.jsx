import React, {useState} from "react";
import Particles, {ParticlesProvider} from "@tsparticles/react";
import {loadSlim} from "@tsparticles/slim";

// tsParticles 4 с бандлом slim: только нужные плагины, поэтому бандл меньше,
// чем у старой версии. Провайдер инициализирует движок один раз на всё дерево,
// компонент Particles только рисует.
const DESKTOP = 110;
const MOBILE = 30;

const initEngine = async (engine) => {
    await loadSlim(engine);
};

const options = (mobile) => ({
    particles: {
        number: {
            value: mobile ? MOBILE : DESKTOP,
            density: {enable: true, width: 1500},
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
});

function prefersReducedMotion() {
    return typeof window !== "undefined"
        && window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Particle() {
    const [reduced] = useState(prefersReducedMotion);

    // При prefers-reduced-motion фон не рисуется совсем.
    if (reduced) return null;

    const mobile = typeof window !== "undefined" && window.innerWidth < 768;

    return (
        <ParticlesProvider init={initEngine}>
            <Particles id="tsparticles" options={options(mobile)}/>
        </ParticlesProvider>
    );
}

export default Particle;
