import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div className={styles.Hero}>
			<p className={styles.Kicker}>Soroban security middleware</p>
			<h1>Aegis Middleware hardens DeFi protocols with reusable guard rails.</h1>
			<p>
				This starter repo is tuned for building plug-and-play security modules
				for high-TVL teams. Use it to prototype re-entrancy locks, access
				control, and rate-limiting flows while keeping the scaffold&apos;s local
				explorer and contract tooling intact.
			</p>
			<div className={styles.HeroActions}>
				<Link to="/debug">
					<Button variant="primary" size="md">
						<Icon.Code02 size="md" />
						Open Contract Explorer
					</Button>
				</Link>
				<Link to={labPrefix()}>
					<Button variant="tertiary" size="md">
						<Icon.SearchMd size="md" />
						Open Transaction Explorer
					</Button>
				</Link>
			</div>
		</div>

		<Card>
			<h2>
				<Icon.Shield02 size="lg" />
				What this repo is for
			</h2>
			<p>
				Aegis Middleware is being shaped into a contribution-ready security
				starter for Soroban contracts. The goal is to keep the middleware
				modules small, composable, and testable so protocol teams can adopt the
				parts they need without inheriting unnecessary risk.
			</p>
			<ul>
				<li>Re-entrancy protection for stateful protocol flows.</li>
				<li>Access-control helpers for admin and operator boundaries.</li>
				<li>Rate-limiting primitives for sensitive or high-frequency actions.</li>
			</ul>
		</Card>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Scaffold sandbox
			</h2>
			<p>
				The sample contract sandbox stays available so you can validate the
				local build, generated clients, and explorer workflow while the security
				modules evolve.
			</p>
			<GuessTheNumber />
			<p>
				Use the sandbox to confirm the scaffold still works, then swap in
				middleware-focused contracts and tests as the repo grows.
			</p>
		</Card>

		<Card>
			<h2>
				<Icon.BookOpen01 size="lg" />
				Contribution focus
			</h2>
			<ol>
				<li>Build a security module with a single clear responsibility.</li>
				<li>Cover success and failure paths with unit and fuzz tests.</li>
				<li>Document how protocol developers should integrate the module.</li>
				<li>Open scoped issues that map to the Wave strategy in `WAVE.md`.</li>
			</ol>
			<p>
				When you are ready to work on the protocol-facing surface, start with
				feature issues that are narrow enough to review quickly and broad enough
				to produce reusable middleware patterns.
			</p>
		</Card>
	</div>
)

export default Home
