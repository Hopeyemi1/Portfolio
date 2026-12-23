import "./Home.css";
import weconnectDashboard from "../assets/weconnect-dashboard.png";
import pocketwise from "../assets/pocketwise.webp";

const skills = [
	{
		title: "Core",
		items: ["HTML5", "CSS3", "JavaScript"],
	},
	{
		title: "Frontend",
		items: ["React", "React Router", "Component Architecture"],
	},
	{
		title: "Styling",
		items: ["CSS Modules", "Responsive CSS", "Bootstrap"],
	},
	{
		title: "Tools",
		items: ["Git", "GitHub", "VS Code"],
	},
	{
		title: "Integration",
		items: ["REST APIs", "API Integration", "Local Storage"],
	},
];

const projects = [
	{
		name: "WeConnect",
		label: "Professional Networking Platform",
		description:
			"A professional networking platform designed to help digital and financial professionals showcase their expertise, build visibility, and discover opportunities. The platform is under active development with a focus on scalability and production readiness.",
		technologies: ["React", "JavaScript", "CSS Modules", "REST APIs"],
		image: weconnectDashboard,
		imageAlt: "WeConnect dashboard preview",
		status: "Private project · In development",
	},
	{
		name: "Enterprise Document Management System",
		label: "EDMS · Internship project",
		description:
			"An enterprise document management platform featuring document previews, approval workflows, download management, dashboard interfaces, user management, and API integrations.",
		technologies: ["React", "CSS Modules", "REST APIs"],
		status: "Confidential client project",
	},
	{
		name: "PocketWise – Finance Dashboard",
		label: "Personal Finance Dashboard",
		description:
			"A responsive personal finance dashboard that enables users to monitor their financial balance, track income and expenses, manage budgets, and visualize spending patterns through interactive charts and analytics.",
		technologies: ["React", "JavaScript", "CSS", "Recharts"],
		image: pocketwise,
		imageAlt: "PocketWise finance dashboard preview",
		github: "https://github.com/Hopeyemi1/finance-dashboard",
		status: "Personal project",
	},
	{
		name: "Interactive Image Gallery",
		label: "CodeAlpha Internship · 01",
		description:
			"A responsive image gallery built to display and organize images in an interactive layout, with a focus on clean presentation and easy navigation.",
		technologies: ["HTML", "CSS", "JavaScript"],
		github:
			"https://github.com/Hopeyemi1/CodeAlpha_Project/tree/main/Task-1-Image-Gallery",
	},
	{
		name: "Interactive Calculator",
		label: "CodeAlpha Internship · 02",
		description:
			"A functional calculator application for basic mathematical operations, presented through a clean and responsive user interface.",
		technologies: ["HTML", "CSS", "JavaScript"],
		github:
			"https://github.com/Hopeyemi1/CodeAlpha_Project/tree/main/Calculator",
	},
	{
		name: "Music Player",
		label: "CodeAlpha Internship · 03",
		description:
			"A browser-based music player with audio playback functionality and an interactive interface for listening to music.",
		technologies: ["React", "JavaScript", "CSS"],
		github:
			"https://github.com/Hopeyemi1/CodeAlpha_Project/tree/main/task-4-music-player",
	},
];


const socialLinks = [
	{
		label: "GitHub",
		short: "GH",
		href: "https://github.com/Hopeyemi1",
	},
	{
		label: "LinkedIn",
		short: "in",
		href: "https://www.linkedin.com/in/yusuf-mubarak-807b873b3/",
	},
	{
		label: "Email",
		short: "@",
		href: "mailto:ym32811@gmail.com",
	},
];

function Home() {
	return (
		<div className="portfolio" id="home">
			<header className="navbar">
				<a
					className="logo"
					href="#home"
					aria-label="Yusuf Mubarak home"
				>
					Yusuf<span>.</span>
				</a>

				<nav className="navLinks" aria-label="Main navigation">
					<a href="#home">Home</a>
					<a href="#about">About</a>
					<a href="#skills">Skills</a>
					<a href="#projects">Projects</a>
					<a href="#contact">Contact</a>
				</nav>

				<a
					className="navCvButton"
					href="/Yusuf-Mubarak-CV.pdf"
					target="_blank"
					rel="noreferrer"
				>
					Download CV <span aria-hidden="true">↗</span>
				</a>
			</header>

			<main>
				<section className="hero sectionShell">
					<div className="heroContent">
						<p className="eyebrow">
							<span className="eyebrowDot" /> Hello, I'm
						</p>
						<h1>
							Yusuf <span>Mubarak</span>
						</h1>
						<h2>Frontend Developer | React.js | JavaScript</h2>
						<p className="heroDescription">
							I build responsive, accessible, and user-friendly web
							applications that solve real-world problems. I enjoy turning
							ideas into clean interfaces and useful digital experiences.
						</p>

						<div className="heroActions">
							<a className="button buttonPrimary" href="#projects">
								View My Projects <span aria-hidden="true">→</span>
							</a>
							<a className="button buttonOutline" href="#contact">
								Contact Me
							</a>
						</div>

						<div className="socialLinks" aria-label="Social links">
							{socialLinks.map((social) => (
								<a
									key={social.label}
									href={social.href}
									aria-label={social.label}
									title={social.label}
									target={social.href.startsWith("mailto:")
										? undefined
										: "_blank"}
									rel={social.href.startsWith("mailto:")
										? undefined
										: "noreferrer"}
								>
									{social.short}
								</a>
							))}
						</div>
					</div>

					<div className="heroVisual">
						<div className="heroGlow" />
						<img
							src="/profile.png"
							alt="Portrait of Yusuf Mubarak"
						/>
						<div className="floatingBadge">
							<span className="availabilityDot" />
							Open to opportunities
						</div>
					</div>
				</section>

				<section
					className="aboutSection sectionShell"
					id="about"
				>
					<div className="sectionHeading">
						<p className="eyebrow">A little about me</p>
						<h2>
							About <span>Me</span>
						</h2>
					</div>
					<div className="aboutContent">
						<p>
							I'm Yusuf Mubarak, a Frontend Developer passionate about
							building responsive, accessible, and user-friendly web
							applications. I work primarily with React and JavaScript,
							creating reusable components, interactive interfaces, and
							dashboard experiences.
						</p>
						<p>
							During my frontend development internship, I collaborated
							with a development team, worked with REST APIs, and
							contributed to enterprise applications. I am continuously
							learning and looking for opportunities to grow while
							building products that make a practical difference.
						</p>
						<a className="textLink" href="#experience">
							More about my experience <span aria-hidden="true">→</span>
						</a>
					</div>
				</section>

				<section
					className="skillsSection sectionShell"
					id="skills"
				>
					<div className="sectionHeading">
						<p className="eyebrow">What I work with</p>
						<h2>
							My <span>Skills</span>
						</h2>
						<p className="sectionIntro">
							Technologies and tools I use to build modern web applications.
						</p>
					</div>

					<div className="skillsGrid">
						{skills.map((group) => (
							<article
								className="skillCard"
								key={group.title}
							>
								<h3>{group.title}</h3>
								<div className="skillTags">
									{group.items.map((item) => (
										<span key={item}>{item}</span>
									))}
								</div>
							</article>
						))}
					</div>
				</section>

				<section
					className="projectsSection sectionShell"
					id="projects"
				>
					<div className="sectionHeading">
						<p className="eyebrow">Selected work</p>
						<h2>
							Featured <span>Projects</span>
						</h2>
						<p className="sectionIntro">
							A selection of projects that showcase my skills and
							experience.
						</p>
					</div>

					<div className="projectGrid">
						{projects.map((project, index) => (
							<article
								className="projectCard"
								key={project.name}
							>
								{project.image ? (
									<div className="projectImageWrap">
										<img
											src={project.image}
											alt={project.imageAlt}
										/>
									</div>
								) : (
									<div
										className="projectPlaceholder"
										aria-hidden="true"
									>
										<span>0{index + 1}</span>
										<div className="placeholderWindow">
											<i />
											<i />
											<i />
											<div className="placeholderLine" />
											<div className="placeholderLine short" />
											<div className="placeholderBlocks">
												<b />
												<b />
												<b />
											</div>
										</div>
									</div>
								)}

								<p className="projectLabel">{project.label}</p>
								<h3>{project.name}</h3>
								<p className="projectDescription">
									{project.description}
								</p>

								<div className="projectTags">
									{project.technologies.map((technology) => (
										<span key={technology}>{technology}</span>
									))}
								</div>

								<div className="projectFooter">
									{project.github ? (
										<a
											className="button buttonSmall buttonPrimary"
											href={project.github}
											target="_blank"
											rel="noreferrer"
										>
											GitHub <span aria-hidden="true">↗</span>
										</a>
									) : (
										<span className="projectStatus">
											{project.status}
										</span>
									)}
								</div>
							</article>
						))}
					</div>
				</section>

				<section
					className="experienceSection sectionShell"
					id="experience"
				>
					<div className="sectionHeading">
						<p className="eyebrow">Where I've worked</p>
						<h2>
							Professional <span>Experience</span>
						</h2>
					</div>

					<article className="timelineCard">
						<div className="timelineMarker" />
						<div className="timelineTop">
							<div>
								<h3>Frontend Developer Intern</h3>
								<p className="timelineMeta">
									Frontend Development Internship
								</p>
							</div>
							<span className="timelinePill">Internship</span>
						</div>
						<p>
							Worked as a Frontend Developer Intern, collaborating with a
							development team to build and maintain enterprise web
							applications using React and modern frontend technologies.
						</p>
						<ul className="checkList">
							<li>
								Developed responsive and reusable React components.
							</li>
							<li>
								Integrated frontend applications with REST APIs.
							</li>
							<li>
								Collaborated with backend developers to implement business
								requirements.
							</li>
							<li>
								Improved user interfaces and overall user experience.
							</li>
							<li>
								Contributed to confidential enterprise projects, including
								EDMS, OGIRS Portal, OGSR, and HEISTA.
							</li>
						</ul>
					</article>
				</section>

				<section
					className="educationSection sectionShell"
					id="education"
				>
					<div className="sectionHeading">
						<p className="eyebrow">Academic background</p>
						<h2>Education</h2>
					</div>
					<article className="educationCard">
						<div
							className="educationIcon"
							aria-hidden="true"
						>
							✦
						</div>
						<div>
							<h3>Ambrose Alli University, Ekpoma</h3>
							<p className="degree">
								Bachelor of Science (B.Sc.) in Business Administration
							</p>
							<p className="educationDate">
								Expected Graduation: 2026
							</p>
							<p>
								Alongside my studies, I developed a strong passion for
								software development and have dedicated time to learning
								modern frontend technologies, building real-world
								applications, and continuously improving my skills as a
								React Developer.
							</p>
						</div>
					</article>
				</section>

				<section
					className="cvSection sectionShell"
					id="resume"
				>
					<div className="cvCard">
						<div className="cvIcon" aria-hidden="true">
							CV
						</div>
						<div className="cvContent">
							<p className="eyebrow">My professional profile</p>
							<h2>
								Explore My <span>Resume</span>
							</h2>
							<p>
								Want to know more about my skills, experience, and
								background? View my CV online or download a copy.
							</p>
							<div className="cvActions">
								<a
									className="button buttonPrimary"
									href="/Yusuf-Mubarak-CV.pdf"
									target="_blank"
									rel="noreferrer"
								>
									View CV <span aria-hidden="true">↗</span>
								</a>
								<a
									className="button buttonOutline"
									href="/Yusuf-Mubarak-CV.pdf"
									download="Yusuf-Mubarak-CV.pdf"
								>
									Download CV <span aria-hidden="true">↓</span>
								</a>
							</div>
						</div>
					</div>
				</section>

				<section
					className="contactSection sectionShell"
					id="contact"
				>
					<div className="contactCard">
						<div>
							<p className="eyebrow">Have a project in mind?</p>
							<h2>
								Interested in working <span>together?</span>
							</h2>
							<p>
								I'm open to remote frontend opportunities, freelance
								projects, and meaningful collaborations.
							</p>
						</div>
						<a
							className="button buttonPrimary"
							href="mailto:ym32811@gmail.com"
						>
							Get In Touch <span aria-hidden="true">→</span>
						</a>
					</div>

					<div className="contactDetails">
						<a href="mailto:ym32811@gmail.com">ym32811@gmail.com</a>
						<a
							href="https://wa.me/2348149950618"
							target="_blank"
							rel="noreferrer"
						>
							WhatsApp
						</a>
						<a
							href="https://github.com/Hopeyemi1"
							target="_blank"
							rel="noreferrer"
						>
							GitHub
						</a>
						<a
							href="https://www.linkedin.com/in/yusuf-mubarak-807b873b3/"
							target="_blank"
							rel="noreferrer"
						>
							LinkedIn
						</a>
					</div>
				</section>
			</main>

			<footer className="footer sectionShell">
				<a className="logo" href="#home">
					Yusuf<span>.</span>
				</a>
				<p>
					© {new Date().getFullYear()} Yusuf Mubarak. Built with React.
				</p>
				<a className="backToTop" href="#home">
					Back to top ↑
				</a>
			</footer>
		</div>
	);
}

export default Home;
