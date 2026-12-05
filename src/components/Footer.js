import React from "react";
import {Col, Container, Row} from "react-bootstrap";
import {FaEnvelope, FaLinkedinIn} from "react-icons/fa";
import {hasDownloadedCv} from "../data/optionalData";

// todo сделать через медиасайз
function Footer() {
    const date = new Date();
    const year = date.getFullYear();

    // The downloaded CV is preferred, the committed one is the fallback.
    const myCvLink = hasDownloadedCv() ? "/cv/Roman_Surkov_CV_updated.pdf" : "/cv/Roman_Surkov_Cv.pdf";

    return (
        <Container fluid className="footer">
            <Row>
                <Col md="4" className="footer-copyright">
                    <h3>By Roman Surkov</h3>
                </Col>
                <Col md="4" className="footer-copyright">
                    <h3>Copyright © {year}</h3>
                </Col>
                <Col md="4" className="footer-body">
                    <ul className="footer-icons">
                        <li className="social-icons" key={'fs0'}>
                            <a href="https://www.linkedin.com/in/roman-surkoff/"
                               style={{color: "white"}}
                               target="_blank"
                               rel="noopener noreferrer"
                            >
                                <FaLinkedinIn/>
                            </a>
                        </li>

                        <li className="social-icons" key={'fs1'}>
                            <a
                                href="mailto:surkoff.com@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{color: "white"}}
                            >
                                <FaEnvelope />
                            </a>
                        </li>

                        <li className="social-icons" key={'s4'}>
                            <a
                                href={myCvLink}
                                download={"Roman_Surkov_CV.pdf"}
                                target="_blank"
                                rel="noreferrer"
                                style={{color: "white", textDecoration: "none" }}
                            >
                                CV
                            </a>
                        </li>
                    </ul>
                </Col>
            </Row>
        </Container>
    );
}

export default Footer;
