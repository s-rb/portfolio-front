// Single access point for resume data.
//
// The canonical data lives in https://github.com/s-rb/s-rb and is downloaded by
// scripts/fetchData.js into this folder as fetched*.json snapshots. Those
// snapshots are committed, so builds work offline and always show a known
// revision.
import fetchedWorkExperience from "./fetchedWorkExperience.json";
import fetchedProjects from "./fetchedProjects.json";
import fetchedTechStack from "./fetchedTechStack.json";

export const experienceData = fetchedWorkExperience;
export const projectsData = fetchedProjects;
export const techStackData = fetchedTechStack;

// The CV is downloaded from the same source into public/cv.
export const CV_PATH = "/cv/Roman_Surkov_CV.pdf";
