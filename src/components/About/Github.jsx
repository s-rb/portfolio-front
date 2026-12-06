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
        {/* The calendar renders a fixed-width SVG (about 1055px), so on narrow
            screens it was cut off instead of shrinking. The wrapper scales it. */}
        <div className="github-calendar-wrapper">
          <GitHubCalendar
            username="s-rb"
            blockSize={15}
            blockMargin={5}
            // v5 dropped the color prop: colors come from a theme. Two colors,
            // the zero and the maximum level, are expanded into a white-to-blue scale.
            theme={{
              light: ["#ebedf0", "#4169e1"],
              dark: ["#ebedf0", "#4169e1"],
            }}
            fontSize={16}
          />
        </div>
      </CalendarErrorBoundary>
    </Row>
  );
}

export default Github;
