import React from "react";
import {GitHubCalendar} from "react-github-calendar";
import "react-github-calendar/tooltips.css";
import {Row} from "react-bootstrap";

// The calendar is fetched from a third-party API. If it fails, keep the layout
// but show nothing instead of a broken widget or an unhandled rejection.
class CalendarErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {hasError: false};
    }

    static getDerivedStateFromError() {
        return {hasError: true};
    }

    render() {
        if (this.state.hasError) return null;
        return this.props.children;
    }
}

function Github() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
        How Much I <strong className="blue">Code</strong>
      </h1>
      <CalendarErrorBoundary>
        <GitHubCalendar
          username="s-rb"
          blockSize={15}
          blockMargin={5}
          color="#4169e1"
          fontSize={16}
        />
      </CalendarErrorBoundary>
    </Row>
  );
}

export default Github;
