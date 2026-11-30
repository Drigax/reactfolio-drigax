import React, { useEffect } from "react";

import NavBar from "./navBar";
import Footer from "./footer";

/** Page frame: sticky top bar, content column over the showreel, footer. */
const Layout = ({ active, children }) => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<React.Fragment>
			<NavBar active={active} />
			<main className="page">{children}</main>
			<Footer />
		</React.Fragment>
	);
};

export default Layout;
