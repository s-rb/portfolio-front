import React from "react";
import Card from "react-bootstrap/Card";
import { TimeLine } from "./TimeLine";
import { experienceData as defaultExpData } from "../../data/experienceData";
import { loadOptionalJson } from "../../data/optionalData";

function ExperienceCard() {
    const experienceData = loadOptionalJson("fetchedWorkExperience.json", defaultExpData);

    const expData = [].concat(
        ...(experienceData.experience || []),
        ...(experienceData.engineering_experience || [])
    );

    return (
        <Card className="quote-card-view">
            <Card.Body className="timeline-card-body">
                <TimeLine expData={expData} companies={experienceData.companies} listKey={1} />
            </Card.Body>
        </Card>
    );
}

export default ExperienceCard;