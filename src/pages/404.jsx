import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFaceSadTear } from "@fortawesome/free-regular-svg-icons";

import Layout from "../components/common/layout";
import OpenGraphMeta from "../components/openGraph/openGraphMeta";

import INFO from "../data/user";

import "./styles/404.css";

const Notfound = () => {
	useEffect(() => {
		document.title = `404 | ${INFO.main.title}`;
	}, []);

	return (
		<React.Fragment>
			<OpenGraphMeta
				title={`404 | ${INFO.main.title}`}
				description={`Page Not Found | ${INFO.main.title}`}
				url={`${INFO.main.url}/404`}
				image={`${INFO.main.url}/${INFO.main.logo}`}
				siteName={`${INFO.main.sitename}`}
			/>
			<Layout>
				<section className="panel accent-pink notfound">
					<h1 className="title">
						Oops! <FontAwesomeIcon icon={faFaceSadTear} />
					</h1>
					<p className="subtitle">
						Huh, I can't seem to find that page. Your requested URL "
						{window.location.href}" was not found on this server.
					</p>
					<Link to="/" className="notfound-link">
						Get me out of here!
					</Link>
				</section>
			</Layout>
		</React.Fragment>
	);
};

export default Notfound;
