import React from "react";
import { Link } from "react-router-dom";

const isExternal = (to) => /^(https?:|mailto:)/.test(to);

/** Router link for site paths; a new-tab anchor for absolute URLs and mailto. */
const SmartLink = ({ to, children, ...rest }) =>
	isExternal(to) ? (
		<a href={to} target="_blank" rel="noreferrer" {...rest}>
			{children}
		</a>
	) : (
		<Link to={to} {...rest}>
			{children}
		</Link>
	);

export default SmartLink;
