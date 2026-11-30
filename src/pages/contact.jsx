import React from "react";
import { Helmet } from "react-helmet";

import Layout from "../components/common/layout";
import Socials from "../components/about/socials";
import OpenGraphMeta from "../components/openGraph/openGraphMeta";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/contact.css";

const Contact = () => {
	const currentSEO = SEO.find((item) => item.page === "contact");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Contact | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>

			<OpenGraphMeta
				title={`Contact | ${INFO.main.title}`}
				description={currentSEO.description}
				url={`${INFO.main.url}/contact`}
				image={`${INFO.main.url}/${INFO.main.logo}`}
				siteName={`${INFO.main.sitename}`}
			/>

			<Layout active="contact">
				<div className="contact">
					<section className="panel accent-mint">
						<h1 className="title">{INFO.contact.title}</h1>
						<div className="subtitle">{INFO.contact.content}</div>
					</section>
					<aside className="panel accent-green">
						<Socials labels />
					</aside>
				</div>
			</Layout>
		</React.Fragment>
	);
};

export default Contact;
