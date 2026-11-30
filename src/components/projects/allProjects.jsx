import React from "react";

import Project from "./project";

import INFO from "../../data/user";

const ACCENTS = ["accent-green", "accent-blue", "accent-pink", "accent-mint"];

const AllProjects = () => (
	<div className="grid">
		{INFO.projects.map((project, index) => (
			<Project
				key={project.title}
				logo={project.logo}
				title={project.title}
				description={project.description}
				linkText={project.linkText}
				link={project.link}
				accent={ACCENTS[index % ACCENTS.length]}
			/>
		))}
	</div>
);

export default AllProjects;
