import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
	faBluesky,
	faGithub,
	faInstagram,
	faLinkedin,
	faMastodon,
	faTwitter,
} from "@fortawesome/free-brands-svg-icons";

import INFO from "../../data/user";

import "./styles/socials.css";

const SOCIALS = [
	{ icon: faTwitter, href: INFO.socials.twitter, label: "Twitter" },
	{ icon: faBluesky, href: INFO.socials.bluesky, label: "Bluesky" },
	{ icon: faMastodon, href: INFO.socials.mastodon, label: "Mastodon" },
	{ icon: faGithub, href: INFO.socials.github, label: "GitHub" },
	{ icon: faLinkedin, href: INFO.socials.linkedin, label: "LinkedIn" },
	{ icon: faInstagram, href: INFO.socials.instagram, label: "Instagram" },
	{ icon: faEnvelope, href: `mailto:${INFO.main.email}`, label: INFO.main.email },
];

/** Social links: an icon row, or with `labels` a list of icon and name. */
const Socials = ({ labels = false }) => (
	<ul className={labels ? "socials socials-list" : "socials socials-row"}>
		{SOCIALS.map((social) => (
			<li key={social.label}>
				<a
					href={social.href}
					target="_blank"
					rel="noreferrer"
					aria-label={labels ? undefined : social.label}
				>
					<FontAwesomeIcon icon={social.icon} className="socials-icon" />
					{labels && <span>{social.label}</span>}
				</a>
			</li>
		))}
	</ul>
);

export default Socials;
