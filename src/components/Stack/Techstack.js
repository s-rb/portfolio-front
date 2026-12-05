import React from "react";
import {Col, Row} from "react-bootstrap";
import Container from "react-bootstrap/Container";
import defaultTechStack from "../../data/techStack";
import {loadOptionalJson} from "../../data/optionalData";

const isSVG = (icon) => {
    return icon && icon.endsWith('.svg');
};

const InlineSVG = ({ src }) => {
    const [svgContent, setSvgContent] = React.useState('');

    React.useEffect(() => {
        let isMounted = true;

        const fetchSVG = async () => {
            try {
                const response = await fetch(src);
                if (response.ok) {
                    const text = await response.text();
                    if (isMounted) setSvgContent(text);
                } else {
                    console.error('Failed to fetch SVG:', response.statusText);
                }
            } catch (error) {
                console.error('Error fetching SVG:', error);
            }
        };

        fetchSVG();

        return () => {
            isMounted = false;
        };
    }, [src]);

    return (
        <div
            className="tech-icon-svg"
            dangerouslySetInnerHTML={{ __html: svgContent }}
        />
    );
};

const TechStackSection = ({title, items}) => {
    const visibleItems = (items || []).filter((o) => o?.title && o?.icon);

    return (
        <>
            <h1 className="project-heading">{title}</h1>
            <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
                {visibleItems.map((o, idx) =>
                    <Col key={idx} xs={4} md={2} className="tech-icons">
                        {isSVG(o.icon)
                            ? <InlineSVG src={`/assets/images/icons/${o.icon}`} />
                            : <img alt={`${o.title}-icon`} src={`/assets/images/icons/${o.icon}`} style={{ width: '1em', height: '1em' }} />}
                        <p className="tech-icon-text">{o.title}</p>
                    </Col>
                )}
            </Row>
        </>
    );
};

function Techstack() {
    const techStack = loadOptionalJson("fetchedTechStack.json", defaultTechStack);

    return (
        <Container>
            <TechStackSection title={<>Primary <strong className="blue">Stack</strong></>} items={techStack?.primary} />
            <TechStackSection title={<>Secondary <strong className="blue">Stack</strong></>} items={techStack?.secondary} />
            <TechStackSection title={<>Hobby <strong className="blue">Stack</strong></>} items={techStack?.hobby} />
        </Container>
    );
}

export default Techstack;