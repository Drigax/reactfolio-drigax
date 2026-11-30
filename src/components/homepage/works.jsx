import React from "react";

import "./styles/works.css";

const WORKS = [
	{
		image: "/images/amazon-logo.png",
		company: "Amazon Leo",
		title: "Embedded Software Engineer",
		duration: "2025 - Present",
	},
	{
		image: "/images/cantankerous-creations-logo.png",
		company: "Cantankerous Creations",
		link: "https://cantankerouscreations.net/",
		title: "CEO",
		duration: "2024 - Present",
	},
	{
		image: "/images/riot-games-logo.png",
		company: "Riot Games",
		title: "Senior Software Engineer",
		duration: "2021 - 2024",
	},
	{
		image: "/images/microsoft-logo.png",
		company: "Microsoft Corporation",
		title: "Software Engineer",
		duration: "2019 - 2021",
	},
	{
		image: "/images/microsoft-logo.png",
		company: "Microsoft Corporation",
		title: "Associate Software Engineer",
		duration: "2017 - 2019",
	},
];

const Works = () => (
	<div className="panel accent-green">
		<ol className="works">
			{WORKS.map((work) => (
				<li className="work" key={`${work.company}-${work.title}`}>
					<img src={work.image} alt="" className="work-image" />
					<div className="work-text">
						<div className="work-company">
							{work.link ? (
								<a href={work.link} target="_blank" rel="noreferrer">
									{work.company}
								</a>
							) : (
								work.company
							)}
						</div>
						<div className="work-title">{work.title}</div>
					</div>
					<div className="work-duration">{work.duration}</div>
				</li>
			))}
		</ol>
	</div>
);

export default Works;
