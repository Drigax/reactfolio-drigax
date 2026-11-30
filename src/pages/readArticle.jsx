import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import Layout from "../components/common/layout";
import OpenGraphMeta from "../components/openGraph/openGraphMeta";
import Notfound from "./404";

import INFO from "../data/user";
import SEO from "../data/seo";
import ARTICLES_DATA from "../data/articles";

import "./styles/readArticle.css";

let ArticleStyle = styled.div``;

const ReadArticle = () => {
	const navigate = useNavigate();
	const { slug } = useParams();

	const article = ARTICLES_DATA.articles[Number(slug) - 1];
	const currentSEO = SEO.find((item) => item.page === "articles");

	if (!article) {
		return <Notfound />;
	}

	ArticleStyle = styled.div`
		${article.style}
	`;

	return (
		<React.Fragment>
			<Helmet>
				<title>{`${article.title} | ${INFO.main.title}`}</title>
				<meta name="description" content={article.description} />
				<meta name="keywords" content={(article.keywords || []).join(", ")} />
			</Helmet>

			<OpenGraphMeta
				title={`${article.title} | ${INFO.main.title}`}
				description={currentSEO.description}
				url={`${INFO.main.url}/article/${slug}`}
				image={`${INFO.main.url}/${INFO.main.logo}`}
				siteName={`${INFO.main.sitename}`}
			/>

			<Layout active="articles">
				<article className="panel accent-mint read-article">
					<button
						type="button"
						className="read-article-back"
						onClick={() => navigate(-1)}
					>
						<FontAwesomeIcon icon={faArrowLeft} /> Back
					</button>
					<div className="read-article-date">{article.date}</div>
					<h1 className="title">{article.title}</h1>
					<div className="read-article-body">
						<ArticleStyle>{article.body}</ArticleStyle>
					</div>
				</article>
			</Layout>
		</React.Fragment>
	);
};

export default ReadArticle;
