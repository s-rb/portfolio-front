import React from "react";
import {Col, Row} from "react-bootstrap";
import Container from "react-bootstrap/Container";
import {techStackData} from "../../data/resumeData";

// Иконки лежат локально в public/assets/images/icons и скачиваются один раз при
// сборке через npm run fetch-data. Здесь обычный <img>: браузер кэширует файл,
// нет запросов из JS и нет dangerouslySetInnerHTML с чужим SVG.
const TechStackSection = ({title, items}) => {
    const visibleItems = (items || []).filter((o) => o?.title && o?.icon);

    return (
        <>
            <h1 className="project-heading">{title}</h1>
            <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
                {visibleItems.map((o, idx) =>
                    <Col key={idx} xs={4} md={2} className="tech-icons">
                        <img
                            alt={`${o.title}-icon`}
                            src={`/assets/images/icons/${o.icon}`}
                            title={o.title}
                            loading="lazy"
                            decoding="async"
                        />
                        <p className="tech-icon-text">{o.title}</p>
                    </Col>
                )}
            </Row>
        </>
    );
};

function Techstack() {
    return (
        <Container>
            <TechStackSection title={<>Primary <strong className="blue">Stack</strong></>} items={techStackData?.primary} />
            <TechStackSection title={<>Secondary <strong className="blue">Stack</strong></>} items={techStackData?.secondary} />
            <TechStackSection title={<>Hobby <strong className="blue">Stack</strong></>} items={techStackData?.hobby} />
        </Container>
    );
}

export default Techstack;
