import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import SmartLink from "../common/smartLink";

import "./styles/project.css";

const Project = ({ logo, title, description, linkText, link, accent }) => (
	<SmartLink to={link} className={`panel panel-link project ${accent}`}>
		<div className="project-logo">
			<img src={logo} alt="" />
		</div>
		<h3 className="project-title">{title}</h3>
		<p className="project-description">{description}</p>
		<div className="project-link">
			{linkText} <FontAwesomeIcon icon={faArrowRight} />
		</div>
	</SmartLink>
);

export default Project;
