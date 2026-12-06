import React, {useEffect, useState} from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import logo from "../assets/logo-clean.svg";
import {Link, NavLink} from "react-router-dom";
import {
    AiOutlineHome,
    AiOutlineFundProjectionScreen,
    AiOutlineUser, AiOutlineContacts
} from "react-icons/ai";
import {
    ImStack
} from "react-icons/im";
import {GiNotebook} from "react-icons/gi";
import {BsFileEarmark} from "react-icons/bs";

const BLOG_URL = "https://site.surkoff.com/blog";

function NavBar() {
    const [expand, updateExpanded] = useState(false);
    const [navColour, updateNavbar] = useState(false);

    useEffect(() => {
        const scrollHandler = () => {
            updateNavbar(window.scrollY >= 20);
        };

        scrollHandler();
        window.addEventListener("scroll", scrollHandler, {passive: true});

        return () => window.removeEventListener("scroll", scrollHandler);
    }, []);

    const closeMenu = () => updateExpanded(false);

    return (
        <Navbar
            expanded={expand}
            fixed="top"
            expand="md"
            className={navColour ? "sticky" : "navbar"}
        >
            <Navbar.Brand as={Link} to="/" style={{marginRight: 0}} className="navBrand d-flex nav-link">
                <img src={logo} className="navBrand img-fluid logo" alt="brand"/>
            </Navbar.Brand>
            <Navbar.Toggle
                aria-controls="responsive-navbar-nav"
                onClick={() => updateExpanded(!expand)}
            >
                <span></span>
                <span></span>
                <span></span>
            </Navbar.Toggle>
            <Navbar.Collapse id="responsive-navbar-nav">
                <Nav className="ms-auto">
                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/" end onClick={closeMenu}>
                            <AiOutlineHome style={{marginBottom: "2px"}}/> Home
                        </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/about" onClick={closeMenu}>
                            <AiOutlineUser style={{marginBottom: "2px"}}/> About
                        </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/stack" onClick={closeMenu}>
                            <ImStack style={{marginBottom: "2px"}}/> Tech&nbsp;stack
                        </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/projects" onClick={closeMenu}>
                            <AiOutlineFundProjectionScreen style={{marginBottom: "2px"}}/> Projects
                        </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/cv" onClick={closeMenu}>
                            <BsFileEarmark style={{marginBottom: "2px"}}/> CV
                        </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                        <Nav.Link as={NavLink} to="/contacts" onClick={closeMenu}>
                            <AiOutlineContacts style={{marginBottom: "2px"}}/>{" "}
                            Contacts
                        </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                        <Nav.Link href={BLOG_URL} onClick={closeMenu}>
                            <GiNotebook style={{marginBottom: "2px"}}/> Blog
                        </Nav.Link>
                    </Nav.Item>
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
}

export default NavBar;
