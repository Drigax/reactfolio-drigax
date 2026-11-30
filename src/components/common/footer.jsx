import React from "react";
import { Link } from "react-router-dom";

import "./styles/footer.css";

const Footer = () => (
	<footer className="footer">
		<nav className="footer-links" aria-label="Footer">
			<Link to="/">Home</Link>
			<Link to="/about">About</Link>
			<Link to="/projects">Projects</Link>
			<Link to="/articles">Articles</Link>
			<Link to="/contact">Contact</Link>
		</nav>
		<div className="footer-credits">
			© {new Date().getFullYear()} Nicholas Barlow. All Rights Reserved.
		</div>
	</footer>
);

export default Footer;
