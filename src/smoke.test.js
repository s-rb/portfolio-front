import React from "react";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import App from "./App";
import CV from "./components/CV/CV";
import Techstack from "./components/Stack/Techstack";
import Projects from "./components/Projects/Projects";
import About from "./components/About/About";
import Navbar from "./components/Navbar";
import ErrorBoundary from "./components/ErrorBoundary";

jest.mock("react-tsparticles", () => () => null);
jest.mock("react-github-calendar", () => () => null);
jest.mock("typewriter-effect", () => () => null);

test("app renders", () => {
    render(<App/>);
    expect(screen.getAllByText(/Home/i).length).toBeGreaterThan(0);
});

test("cv renders with fallback data", () => {
    render(<MemoryRouter><CV/></MemoryRouter>);
    expect(screen.getByText("Education")).toBeInTheDocument();
});

test("stack renders", () => {
    render(<MemoryRouter><Techstack/></MemoryRouter>);
    expect(screen.getByText(/Primary/i)).toBeInTheDocument();
});

test("projects render", () => {
    render(<MemoryRouter><Projects/></MemoryRouter>);
    expect(screen.getByText(/My recent/i)).toBeInTheDocument();
});

test("about renders", () => {
    render(<MemoryRouter><About/></MemoryRouter>);
    expect(screen.getByText(/timeline/i)).toBeInTheDocument();
});

test("navbar marks the current route as active", () => {
    const {container} = render(
        <MemoryRouter initialEntries={["/projects"]}>
            <Navbar/>
        </MemoryRouter>
    );
    const active = container.querySelector(".nav-link.active");
    expect(active).not.toBeNull();
    expect(active.textContent).toMatch(/Projects/);
});

test("error boundary shows fallback instead of crashing", () => {
    const Boom = () => {
        throw new Error("boom");
    };
    const spy = jest.spyOn(console, "error").mockImplementation(() => {});
    render(<ErrorBoundary><Boom/></ErrorBoundary>);
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
    spy.mockRestore();
});
