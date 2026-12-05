import React from "react";
import {Col, Container, Row} from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import defaultProjectsData from "../../data/projectsData.json";
import {loadOptionalJson} from "../../data/optionalData";

// todo Сделать всплывающее описание по нажатию или наведению
function Projects() {
    const projectsData = loadOptionalJson("fetchedProjects.json", defaultProjectsData);

    return (
        <Container fluid className="project-section">
            <Particle/>
            <Container>
                <h1 className="project-heading">
                    My recent <strong className="blue">Projects</strong>
                </h1>
                <p style={{color: "white"}}>
                    Here you can see some of my <strong className="blue">side</strong> projects
                </p>

                <Row lg={3} sm={1} md={2} xs={1} style={{justifyContent: "center", paddingBottom: "10px"}}>
                    {projectsData && projectsData.length > 0 && projectsData.map((o, idx) =>
                        <Col className="project-card" key={`${o.name}_${idx}`}>
                            <ProjectCard
                                imgPath={`/${o.image}`}
                                title={o.name}
                                description={o.description}
                                links={o.links}
                            />
                        </Col>
                    )}
                </Row>
            </Container>
        </Container>
    );
}

export default Projects;
