import React from "react";
import { Helmet } from "react-helmet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

import Layout from "../components/common/layout";
import Socials from "../components/about/socials";
import ArticleCard from "../components/articles/articleCard";
import Works from "../components/homepage/works";
import AllProjects from "../components/projects/allProjects";
import OpenGraphMeta from "../components/openGraph/openGraphMeta";

import INFO from "../data/user";
import SEO from "../data/seo";
import ARTICLES_DATA from "../data/articles";

import "./styles/homepage.css";

const Homepage = () => {
	const currentSEO = SEO.find((item) => item.page === "home");
	const articles = [...ARTICLES_DATA.articles].reverse();

	return (
		<React.Fragment>
			<Helmet>
				<title>{INFO.main.title}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>

			<OpenGraphMeta
				title={`${INFO.main.title}`}
				description={currentSEO.description}
				url={`${INFO.main.url}`}
				image={`${INFO.main.url}/${INFO.main.logo}`}
				siteName={`${INFO.main.sitename}`}
			/>

			<Layout active="home">
				<section className="panel accent-green homepage-intro">
					<img src={INFO.main.logo} alt="" className="homepage-portrait" />
					<div className="homepage-intro-text">
						<h1 className="title">{INFO.homepage.title}</h1>
						<div className="subtitle">{INFO.homepage.description}</div>
						<div className="homepage-socials">
							<Socials />
						</div>
					</div>
				</section>

				<div className="reveal homepage-reveal">
					<a href="#projects" className="homepage-scroll" aria-label="Skip to projects">
						<FontAwesomeIcon icon={faChevronDown} />
					</a>
				</div>

				<section id="projects">
					<h2 className="section-label">
						<span className="num">01</span> Projects
					</h2>
					<AllProjects />
				</section>

				<div className="split">
					<section>
						<h2 className="section-label">
							<span className="num">02</span> Articles
						</h2>
						<div className="homepage-articles">
							{articles.map((article, index) => (
								<ArticleCard
									key={article.title}
									date={article.date}
									title={article.title}
									description={article.description}
									link={article.link}
									accent={index % 2 ? "accent-blue" : "accent-pink"}
								/>
							))}
						</div>
					</section>

					<section>
						<h2 className="section-label">
							<span className="num">03</span> Work
						</h2>
						<Works />
					</section>
				</div>
			</Layout>
		</React.Fragment>
	);
};

export default Homepage;
