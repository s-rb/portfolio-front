import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import {BsPaperclip} from "react-icons/bs";

function ProjectCards(props) {
    return (
        <Card className="project-card-view">
            <Card.Header><Card.Title style={{paddingTop: "1em"}}>{props.title}</Card.Title></Card.Header>
            {props.imgPath && (
                <Card.Img
                    variant="top"
                    src={props.imgPath}
                    alt={props.title || "card-img"}
                    loading="lazy"
                    decoding="async"
                />
            )}
            <Card.Body>
                <p style={{textAlign: "justify"}} className="project-description">{props.description}</p>
                {props.links && props.links.length > 0 && props.links.map((o, idx) =>
                    <Button key={`${o.name}_${idx}`} className="project-description-btn" variant="primary" href={o.link}
                            target="_blank" rel="noreferrer" title={o.description || o.name}>
                    <BsPaperclip/> &nbsp;{o.name}
                </Button>)}
            </Card.Body>
        </Card>
    );
}

export default ProjectCards;
