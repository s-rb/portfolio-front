import React from "react";
import {Card} from "react-bootstrap";

export const TimeLineItem = ({data, companies, theKey}) => {
    const company = companies?.[data.company];
    // Same resolution as before: a known company wins even when it has no URL,
    // unknown ones fall back to the first known profile.
    const companyUrl = company ? company.url : companies?.Ey?.url;

    return (
        <li key={theKey} className="timeline-item">
            <Card className="mb-4 p-1 timeline-item-content" bg="dark">
                <Card.Body className="timeline-item-card">
                    {data.period && <Card.Text className="timeline-period">{data.period.started} - {data.period.finished ? data.period.finished : 'now'}</Card.Text>}
                    {data.position && <Card.Title className="timeline-company">{data.position}</Card.Title>}
                    {data.company && <Card.Link className="timeline-company-url"
                                                     href={companyUrl}
                                                     target="_blank"
                                                     rel="noopener noreferrer"
                    >{company?.name ? company.name : data.company}
                    </Card.Link>}
                    <span className="circle"/>
                </Card.Body>
            </Card>
        </li>
    )
}
