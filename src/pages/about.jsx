import React from "react";
import { Helmet } from "react-helmet";

import Layout from "../components/common/layout";
import Socials from "../components/about/socials";
import OpenGraphMeta from "../components/openGraph/openGraphMeta";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/about.css";

const About = () => {
	const currentSEO = SEO.find((item) => item.page === "about");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`About | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>
			<OpenGraphMeta
				title={`About | ${INFO.main.title}`}
				description={currentSEO.description}
				url={`${INFO.main.url}/about`}
				image={`${INFO.main.url}/${INFO.main.logo}`}
				siteName={`${INFO.main.sitename}`}
			/>

			<Layout active="about">
				<div className="about">
					<section className="panel accent-blue about-main">
						<h1 className="title">{INFO.about.title}</h1>
						<p className="subtitle">{INFO.about.description}</p>
						<p className="subtitle">
							{INFO.about.studio.text}{" "}
							<a href={INFO.about.studio.link} target="_blank" rel="noreferrer">
								{INFO.about.studio.linkText}
							</a>
						</p>
					</section>

					<aside className="about-side">
						<img src={INFO.main.logo} alt="Portrait of Nicholas Barlow" className="about-portrait" />
						<div className="panel accent-pink">
							<Socials labels />
						</div>
					</aside>
				</div>
			</Layout>
		</React.Fragment>
	);
};

export default About;
