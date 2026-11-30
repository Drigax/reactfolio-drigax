import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import SmartLink from "../common/smartLink";

import "./style/articleCard.css";

const ArticleCard = ({ date, title, description, link, accent = "accent-mint" }) => (
	<SmartLink to={link} className={`panel panel-link article-card ${accent}`}>
		<div className="article-card-date">{date}</div>
		<h3 className="article-card-title">{title}</h3>
		<p className="article-card-description">{description}</p>
		<div className="article-card-link">
			Read article <FontAwesomeIcon icon={faArrowRight} />
		</div>
	</SmartLink>
);

export default ArticleCard;
