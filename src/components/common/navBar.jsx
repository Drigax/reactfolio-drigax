import React from "react";
import { Link } from "react-router-dom";

import INFO from "../../data/user";

import "./styles/navBar.css";

const PAGES = [
	{ key: "home", to: "/", label: "Home" },
	{ key: "about", to: "/about", label: "About" },
	{ key: "projects", to: "/projects", label: "Projects" },
	{ key: "articles", to: "/articles", label: "Articles" },
	{ key: "contact", to: "/contact", label: "Contact" },
];

const NavBar = ({ active }) => (
	<header className="topbar">
		<Link to="/" className="topbar-brand">
			<img src={INFO.main.logo} alt="" className="topbar-logo" />
			<span>{INFO.main.name}</span>
		</Link>
		<nav className="topbar-nav" aria-label="Main">
			{PAGES.map((page) => (
				<Link
					key={page.key}
					to={page.to}
					className={page.key === active ? "is-active" : undefined}
					aria-current={page.key === active ? "page" : undefined}
				>
					{page.label}
				</Link>
			))}
		</nav>
	</header>
);

export default NavBar;
