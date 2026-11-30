import React from "react";
import { Helmet } from "react-helmet";

import Layout from "../components/common/layout";
import AllProjects from "../components/projects/allProjects";
import OpenGraphMeta from "../components/openGraph/openGraphMeta";

import INFO from "../data/user";
import SEO from "../data/seo";

const Projects = () => {
	const currentSEO = SEO.find((item) => item.page === "projects");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Projects | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>

			<OpenGraphMeta
				title={`Projects | ${INFO.main.title}`}
				description={currentSEO.description}
				url={`${INFO.main.url}/projects`}
				image={`${INFO.main.url}/${INFO.main.logo}`}
				siteName={`${INFO.main.sitename}`}
			/>

			<Layout active="projects">
				<section className="panel accent-green">
					<h1 className="title">
						Things I’ve made trying to put my dent in the universe.
					</h1>
					<p className="subtitle">
						I've worked on a variety of projects over the years and I'm
						proud of the progress I've made. Many of these projects are
						open-source and available for others to explore and
						contribute to. If you're interested in any of the projects
						I've worked on, please feel free to check out the code and
						suggest any improvements or enhancements you might have in
						mind. Collaborating with others is a great way to learn and
						grow, and I'm always open to new ideas and feedback.
					</p>
				</section>

				<section>
					<AllProjects />
				</section>
			</Layout>
		</React.Fragment>
	);
};

export default Projects;
