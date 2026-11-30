import React from "react";
import { Helmet } from "react-helmet";

import Layout from "../components/common/layout";
import ArticleCard from "../components/articles/articleCard";
import OpenGraphMeta from "../components/openGraph/openGraphMeta";

import INFO from "../data/user";
import SEO from "../data/seo";
import ARTICLES_DATA from "../data/articles";

const Articles = () => {
	const currentSEO = SEO.find((item) => item.page === "articles");
	const articles = [...ARTICLES_DATA.articles].reverse();

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Articles | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>
			<OpenGraphMeta
				title={`Articles | ${INFO.main.title}`}
				description={currentSEO.description}
				url={`${INFO.main.url}/articles`}
				image={`${INFO.main.url}/${INFO.main.logo}`}
				siteName={`${INFO.main.sitename}`}
			/>

			<Layout active="articles">
				<section className="panel accent-pink">
					<h1 className="title">{INFO.articles.title}</h1>
					<p className="subtitle">{INFO.articles.description}</p>
				</section>

				<section className="grid">
					{articles.map((article, index) => (
						<ArticleCard
							key={article.title}
							date={article.date}
							title={article.title}
							description={article.description}
							link={article.link}
							accent={index % 2 ? "accent-blue" : "accent-mint"}
						/>
					))}
				</section>
			</Layout>
		</React.Fragment>
	);
};

export default Articles;
