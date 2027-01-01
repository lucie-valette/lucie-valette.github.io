// Portfolio d'apprentissage du BUT 3, en anglais. Même structure que but3.fr.mjs.

export default {
  description:
    "Lucie Valette's learning portfolio for the third year of the BUT in Computer Science: carrying out, optimising and collaborating at level 3.",
  h1: "Learning portfolio, BUT 3",
  surtitre: "Level 3 skills",
  intro: [
    "A learning portfolio is a way to show what I learned while carrying out my projects. I give evidence and analyse my work.",
    "The BUT in Computer Science is organised into six skills. In the third year, my RACDV track (building applications: design, development, validation) takes three of them further, up to level 3: building applications, optimising them and collaborating in an IT team.",
    "Each skill is divided into two parts. The critical learning outcomes (AC) are what you need to be able to do at this level. The essential components (CE) describe how to do it well, for example by meeting the client's needs.",
    "This page represents what I acquired in the third year of my BUT. For each item, I state the activity where I worked on it, a piece of evidence and what I take away from it. I rely on my courses and projects from this year, and on my internship at IMAG, carried out at the end of the second year.",
  ],
  competences: [
    {
      numero: 1,
      titre: "Carrying out",
      domaine: "Level 3: adapting applications to a range of platforms (embedded, web, mobile, IoT…)",
      ac: [
        {
          code: "AC31.01",
          titre: "Choose and implement suitable architectures",
          activites: "In the Advanced Programming course (R5.A.05), four of us developed an online directory with Symfony and Twig. The aim was to let each user create a public, unlisted or private profile.",
          actions: [
            "I took care of the User entity, sign-up and maintenance mode.",
            "Maintenance mode has to redirect every page to a message. Rather than adding a check to each controller, I wrote an event listener. Symfony calls it on every request, before the controller. It reads a setting from the <code>.env</code> file and redirects if maintenance is on.",
            "In the entity, I check that the login and the email address are unique. The form displays a message if either one is already taken, and a constraint in the database prevents duplicates.",
          ],
          traces: "The code of the listener. The maintenance page is excluded from the redirection, otherwise it would redirect to itself endlessly.",
          image: {
            src: "/assets/img/but3-c1-ac1.webp",
            largeur: 1400,
            hauteur: 816,
            alt: "PHP code of the MaintenanceListener class, subscribed to Symfony's REQUEST event. It does nothing if maintenance mode is off or if the requested page is /maintenance, and redirects to the maintenance page in all other cases.",
            legende: "MaintenanceListener.php",
          },
          acquis: [
            "Develop a feature within Symfony's architecture",
            "Use an event listener for a rule that concerns the whole application",
            "Check data in the form and in the database",
          ],
          analyse: "With the event listener, the rule is written only once. The other team members did not have to change their controllers, and if we add a page, it is redirected too.",
        },
        {
          code: "AC31.02",
          titre: "Develop an existing application further",
          activites: "For the semester 5 project (SAÉ), four of us are taking over Exige, a business game created in the 1980s and brought to the web with Symfony by a previous team. The aim is to fix this version and develop it further. The project continues in semester 6.",
          actions: [
            "Before touching the code, we spent sprint 0 understanding the state of the application:",
            "- we installed it on a fresh machine by following the README, to see what got in the way",
            "- we compared its results with those of the original game",
            "- we tested the move from Symfony 6.4 to version 7.4, which is supported for longer",
            "The backlog compares two scenarios: taking over the existing code (157 points) or starting from scratch (164 points). The gap is smaller than the uncertainty of the estimate. We chose to take over the existing code, because the application already separates the team side from the referee side.",
          ],
          traces: [
            "Sprint 0 report and product backlog, an extract of which is shown in AC36.04.",
            "The trial update changed 87 packages without conflict and without changing the code. The application gives the same results before and after.",
          ],
          acquis: [
            "Analyse an application written by another team",
            "Compare taking over existing code with rewriting it",
            "Test a framework update and check that it does not change the results",
          ],
          analyse: "I learned that you first need to know an application well before developing it further. For the Symfony update, we did not stop at the absence of errors. We also checked that the results were the same as before.",
        },
        {
          code: "AC31.03",
          titre: "Integrate solutions into a production environment",
          activites: [
            "In the Virtualisation course, five of us ran a Node.js and MongoDB application with Docker.",
            "I also created Vigie, a personal project: a page that says whether the websites used by students are responding.",
          ],
          actions: [
            "<strong>With Docker</strong>, the application exists in two versions. Dev is used to change the code. Prod uses pinned versions, keeps its data and only displays warnings. Traefik is the only one to open a port, and the databases cannot be reached from outside. I added the two stacks used to keep track of everything once it is running: logs and monitoring.",
            "<strong>With Vigie</strong>, publishing is automatic. The tests run on every push, and a second workflow publishes the page with new measurements four times a day.",
          ],
          traces: [
            "The <a href=\"/en/projects/docker-monitoring/\">Docker and monitoring</a> and <a href=\"/en/projects/vigie/\">Vigie</a> case studies show the architecture in detail.",
            "<a href=\"https://lucie-valette.github.io/vigie/\">Vigie is online</a> and <a href=\"https://github.com/lucie-valette/vigie\">its code is public</a>. Below, the production logs of the Docker project.",
          ],
          image: {
            src: "/assets/img/docker-logs-prod.webp",
            largeur: 1258,
            hauteur: 643,
            alt: "Production logs in Grafana, filtered on the prod_app container. A single line appears, a warning: insertion attempt refused, missing label.",
            legende: "In production, only the warning about the refused insertion is kept",
          },
          acquis: [
            "Separate a development environment from a production environment",
            "Keep track of an application in production with logs and measurements",
            "Automate tests and publishing",
          ],
          analyse: "The Docker project taught me the difference between a development environment and a production environment. With Vigie, I learned to publish automatically. I have not done both together yet, that is, automatically deploying containers to a server.",
        },
      ],
      ce: [
        {
          code: "CE1.01",
          titre: "By meeting the needs described by the client",
          activites: "During my internship at IMAG, I developed a tool for the laboratory's staff.",
          traces: "The use case diagram, in the <a href=\"/en/projects/imag/\">case study of the internship</a>.",
          analyse: "The needs were given to me orally. I structured them into specifications before coding, then checked them with my internship supervisor: we listed the rights expected for each role and went through this list point by point.",
        },
        {
          code: "CE1.03",
          titre: "By applying algorithmic principles",
          activites: "In the mathematics lab in Python, I programmed geometric transformations.",
          traces: "The lab presented in AC32.03.",
          analyse: "I broke the problem down into simple steps. For example, for a rotation around a point, I apply three transformations in a row. Each transformation is in a function that I can reuse with another drawing.",
        },
        {
          code: "CE1.04",
          titre: "By ensuring the quality of the code and its documentation",
          activites: "In Vigie, my personal project, I wrote automated tests.",
          traces: "<a href=\"https://github.com/lucie-valette/vigie\">The Vigie repository</a>.",
          analyse: "Five tests check my code with fake responses, so they do not depend on the state of the websites. They run on every push. The documentation was written with the help of an AI, and a file in the repository states who did what.",
        },
        {
          code: "CE1.06",
          titre: "By choosing the appropriate technical resources",
          activites: "During my internship at IMAG and for Vigie, I chose the technologies myself.",
          traces: "The <a href=\"/en/projects/imag/\">IMAG</a> and <a href=\"/en/projects/vigie/\">Vigie</a> case studies.",
          analyse: [
            "At IMAG, I compared Laravel and Symfony, then chose Flight PHP, which is enough for a module of this size. Vue.js and React required a build step that was not planned on the server, so I used Alpine.js.",
            "For Vigie, I used GitHub Actions and GitHub Pages, because they are enough to measure and publish without managing a server.",
          ],
        },
      ],
    },
    {
      numero: 2,
      titre: "Optimising",
      domaine: "Level 3: analysing and optimising applications",
      ac: [
        {
          code: "AC32.01",
          titre: "Anticipate the results of various metrics (execution time, memory use, scaling...)",
          activites: "In the Virtualisation course, we had to choose the memory and processor limits of the fifteen containers in our Docker project. The aim was for everything to fit on a single machine.",
          actions: [
            "Without a limit, a single container can take all the memory of the machine. We started all the stacks, recorded the consumption of each container with <code>docker stats</code>, then chose each limit by anticipating how it would change:",
            "- a wider margin for what grows with the data: databases, Loki, Prometheus",
            "- a margin for the dev application too, which installs its dependencies at startup",
            "- 1 GB for Keycloak, whose Java virtual machine already reserves 512 MB",
          ],
          traces: "<table><caption>Extract from the project README</caption><thead><tr><th scope=\"col\">Service</th><th scope=\"col\">Measured</th><th scope=\"col\">RAM limit</th><th scope=\"col\">CPU limit</th></tr></thead><tbody><tr><th scope=\"row\">Prometheus</th><td>37 MB</td><td>256 MB</td><td>0.30</td></tr><tr><th scope=\"row\">Loki</th><td>42 MB</td><td>256 MB</td><td>0.50</td></tr><tr><th scope=\"row\">Grafana</th><td>313 MB</td><td>512 MB</td><td>0.50</td></tr><tr><th scope=\"row\">MongoDB (prod)</th><td>176 MB</td><td>512 MB</td><td>0.50</td></tr><tr><th scope=\"row\">Keycloak</th><td>350 MB</td><td>1 GB</td><td>1.0</td></tr></tbody></table>",
          acquis: [
            "Measure the consumption of a container",
            "Anticipate how this consumption changes depending on the role of the service",
            "Calculate the worst case for the whole machine",
          ],
          analyse: "A measurement taken at startup is not enough to choose a limit. Prometheus uses 37 MB when it is started, but it stores measurements continuously and will therefore grow. We also calculated the total if every container reaches its limit. It comes to about 5.3 GB, which fits on an 8 GB machine.",
        },
        {
          code: "AC32.02",
          titre: "Profile, analyse and explain the behaviour of existing code",
          activites: [
            "For the Exige project, we analysed the calculation of a game period during sprint 0. The aim was to find out whether the application gave the same results as the original game.",
            "In addition, during my internship at IMAG, I analysed the old seminar management module before rebuilding it.",
          ],
          actions: [
            "<strong>For Exige</strong>, we replayed the first period of the original game's examples with six teams, then compared the amounts. No team had the right result. We then looked in the code for the cause of each difference.",
            "For example, the employees' production capacity was about 54 times too high because of a misplaced bracket. The code calculated <code>IS - 50/250</code> instead of <code>(IS - 50)/250</code>.",
            "<strong>At IMAG</strong>, I studied the code and the database before the rebuild. The business code was mixed with the display code, and about 40% of the columns no longer had any known use.",
          ],
          traces: "<table><caption>Result of period 1, in francs (sprint 0 report). Team 5 cannot be compared, because the web version does not allow its loan to be entered.</caption><thead><tr><th scope=\"col\">Team</th><th scope=\"col\">Web version</th><th scope=\"col\">Original game</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>−1,038,508</td><td>1,057,680</td></tr><tr><th scope=\"row\">2</th><td>−1,075,958</td><td>−87,669</td></tr><tr><th scope=\"row\">3</th><td>−1,919,230</td><td>161,194</td></tr><tr><th scope=\"row\">4</th><td>−825,182</td><td>−50,076</td></tr><tr><th scope=\"row\">6</th><td>−1,440,684</td><td>−44,315</td></tr></tbody></table>",
          acquis: [
            "Compare the results of a program with a reference",
            "Trace a wrong result back to the line of code that causes it",
            "Analyse code and a database before a rebuild",
          ],
          analyse: "I learned to read code starting from the expected result. When an amount was wrong, we knew which part of the calculation to look at. We worked on the accuracy of the calculations and did not measure their speed.",
        },
        {
          code: "AC32.03",
          titre: "Choose and use libraries and methods dedicated to the field of application (imaging, immersion, artificial intelligence, video games, parallelism, computer algebra...)",
          activites: "In a mathematics lab in Python on affine transformations, I used NumPy for matrix calculation and Matplotlib for display. The lab belongs to the field of imaging, because it is about moving, rotating, enlarging and projecting drawings.",
          actions: [
            "A drawing is a matrix of points, and each transformation is another matrix. I programmed:",
            "- the translation, rotation and scaling of a house in two dimensions",
            "- the projection of a three-dimensional cube onto a screen, seen from a chosen point",
            "A rotation around any point is done in three steps: bring this point back to the origin, rotate, then go back. With NumPy, this is written in one line: <code>T2 @ ro @ T1 @ MH</code>.",
          ],
          traces: "The cube after a translation and a rotation, projected onto the screen. It is drawn in a single stroke, which explains the diagonals.",
          image: {
            src: "/assets/img/but3-c2-ac3.webp",
            largeur: 559,
            hauteur: 413,
            etroite: true,
            alt: "Cube in perspective drawn with Matplotlib from the matrix of its projected vertices.",
            legende: "Result of the projection, displayed by Matplotlib",
          },
          acquis: [
            "Use NumPy to calculate with matrices",
            "Display a figure with Matplotlib",
            "Program transformations in two and three dimensions",
          ],
          analyse: "This lab helped me understand the value of a library suited to the field. With homogeneous coordinates, all transformations are written as matrix products, with one extra division for perspective. As NumPy can multiply matrices, I did not have to write a loop to go through the points.",
        },
      ],
      ce: [
        {
          code: "CE2.01",
          titre: "By formalising and modelling complex situations",
          activites: "In the mathematics lab in Python, I represented a three-dimensional object with matrices.",
          traces: "The projection of the cube in AC32.03.",
          analyse: "You have to go from a three-dimensional cube to a drawing on a flat screen. I modelled this step as a matrix product, then a division that gives the perspective effect.",
        },
        {
          code: "CE2.02",
          titre: "By listing common algorithms and data structures",
          activites: "In the Exige project and in the mathematics lab, I came across two ways of storing data.",
          traces: "The sprint 0 report and the lab presented in AC32.03.",
          analyse: [
            "In Exige, the code fetches the second factory in the list without checking that it exists. If the company has only one factory, the calculation stops with an error. The list should be looped through, or the code should check that the item exists.",
            "In the lab, the points are stored in a matrix, one column per point. This is convenient here, because they can all be transformed in a single calculation.",
          ],
        },
        {
          code: "CE2.03",
          titre: "By relying on reasoning patterns",
          activites: "In the Exige project, we looked for the reason why the results were different from those of the original game.",
          traces: "The sprint 0 report.",
          analyse: "To explain a difference, we started from the expected amount, looked for the calculation step that moved away from it, then checked the hypothesis on an example with figures.",
        },
        {
          code: "CE2.04",
          titre: "By justifying choices and validating results",
          activites: "In the Docker project of the Virtualisation course, we chose the limits of each container.",
          traces: "The table in AC32.01.",
          analyse: "Each memory limit is justified by a measurement and by what the service does. The total was checked against an 8 GB machine.",
        },
      ],
    },
    {
      numero: 6,
      titre: "Collaborating",
      domaine: "Level 3: managing an IT team",
      ac: [
        {
          code: "AC36.01",
          titre: "Organise and share technology and information monitoring",
          activites: "In the semester 5 Communication course, we set up information monitoring and shared it on the class forum. My topic was the impact of AI on our brain and our behaviour.",
          actions: [
            "I followed the news with Inoreader on my phone, sorting articles with tags such as “IA” (AI) or “Brain Cognitive”. I then shared three articles on the class forum, with a summary and the source.",
            "I also commented on other students' posts, for example on the use of AI in video game studios and on new CSS features.",
          ],
          traces: [
            "The three articles I shared (in French):",
            "- <a href=\"https://theconversation.com/mon-copain-ia-etait-charmant-cest-bien-ca-le-probleme-288577\">Mon copain IA était charmant, c'est bien ça le problème</a>, on emotional dependence",
            "- <a href=\"https://theconversation.com/les-chatbots-bases-sur-lia-nuisent-a-lapprentissage-des-adolescents-et-le-canada-doit-agir-294538\">Les chatbots basés sur l'IA nuisent à l'apprentissage des adolescents</a>, on school results",
            "- <a href=\"https://theconversation.com/les-souvenirs-a-lere-de-lia-ce-que-nous-perdons-a-confier-nos-vies-aux-machines-296374\">Les souvenirs à l'ère de l'IA</a>, on memory and the right to forget",
          ],
          acquis: [
            "Organise monitoring with a tool and tags",
            "Assess the reliability of a source",
            "Present a news item and respond to those of others",
          ],
          analyse: [
            "My three articles come from The Conversation. I trust this site because the articles are written by researchers and cite their sources. I had not planned to use only this site, but it is where I found the articles that best matched my topic. For future monitoring, I could vary my sources.",
            "This monitoring also concerns me as a developer. If AI writes part of the code, I have to be able to check it. So I want to strengthen my foundations in architecture, debugging and security, and keep a critical mind.",
          ],
        },
        {
          code: "AC36.02",
          titre: "Identify the issues of the digital innovation economy",
          activites: "In the Sustainable and Digital Economics course, four of us prepared a talk on the water consumption of data centres. The aim was to explain why data centres need water, and the problems this causes.",
          actions: [
            "I prepared and presented the second part, the situation around the world. I talked about several issues:",
            "- sharing water: one data centre in four is located in a region that is short of water for part of the year, and 41% draw on the same water as local residents",
            "- transparency: in The Dalles, Oregon, it took thirteen months of legal proceedings to find out that Google was using more than a quarter of the town's water",
            "- the cost of opposition: in the United States, local opposition blocked or delayed 130 billion dollars' worth of projects in the first quarter of 2026",
          ],
          traces: "My part corresponds to slides 4 to 8 of the talk. Here is the first one (in French).",
          image: {
            src: "/assets/img/but3-c6-ac2.webp",
            largeur: 1200,
            hauteur: 675,
            alt: "Slide titled “Consumption is climbing… where water is already scarce”. Four figures: 560 billion litres used by data centres in 2023, 25% of data centres in areas short of water, two thirds of new sites in areas of high water stress, 41% drawing on the same reserves as local residents.",
            legende: "The first slide of my part",
          },
          acquis: [
            "Identify the people affected by an innovation and their interests",
            "Link a technical choice to its economic consequences",
            "Find and present figures with their sources",
          ],
          analyse: "This talk helped me understand that data centres also have a cost for local residents. Companies promise investment, but few jobs, barely fifty in Uruguay. The lack of water is also an economic risk for them, because a contested project can be delayed or changed. In Uruguay and Chile, Google switched to air cooling after demonstrations and legal action.",
        },
        {
          code: "AC36.03",
          titre: "Guide IT change management within an organisation",
          activites: "During my internship at IMAG, a mathematics laboratory, I rebuilt the tool the staff use to manage their seminars. The aim was to replace the old module without getting in the way of the people who use it.",
          actions: [
            "I developed it alone, but the tool changes the habits of several people: the seminar organisers and the administrators. To prepare for this change:",
            "- I wrote specifications from needs given orally, so that we agreed on what was going to change",
            "- I reviewed progress with my internship supervisor about twice a week",
            "- I explained my work to him and showed him what I had used, because he already knew the site well",
            "- I adapted part of the WordPress showcase site to the new database, so that its pages would keep working after the migration",
          ],
          traces: "The <a href=\"/en/projects/imag/\">case study of the internship</a> details the context and the technical choices.",
          acquis: [
            "Put needs given orally into writing",
            "Present technical choices to the person who knows the existing system",
            "Anticipate the effects of a change on other tools",
          ],
          analyse: "The application allows only one organiser per seminar, whereas some are organised by several people. I realised this afterwards. I should have had this rule validated from the start. Next time, I will check earlier that I have understood how the users work.",
        },
        {
          code: "AC36.04",
          titre: "Support IT project management",
          activites: [
            "For the Exige project, we prepared the project management during sprint 0.",
            "In the semester 5 Communication course, we studied how to run meetings. The group role play, a crisis meeting, takes place after this portfolio is handed in.",
          ],
          actions: [
            "<strong>For Exige</strong>, we wrote a product backlog that compares two scenarios: taking over the existing code or starting from scratch. Each task has a priority, an estimate in points and an acceptance criterion, which says how to check that it is finished.",
            "<strong>The Communication course</strong> covers preparing and leading a meeting: setting a goal, sharing out speaking time, rephrasing, summarising, then concluding with decisions. It also deals with groupthink, when everyone goes along with the general opinion without daring to voice a doubt.",
            "<strong>The crisis meeting</strong> is about Isahit, a platform that has data annotated for AI by African workers. The company responds to criticism from the press, trade unions and associations. Each group defends a role using reliable sources. The meeting ends with a vote and recommendations.",
          ],
          traces: [
            "For the crisis meeting, each group hands in, before the session, a one-page summary, its sources, five arguments, three counter-arguments and two proposed solutions.",
            "Below, an extract from the Exige product backlog (in French): four of the 28 tasks in the takeover scenario.",
          ],
          image: {
            src: "/assets/img/but3-c6-ac4.webp",
            largeur: 1400,
            hauteur: 523,
            alt: "Backlog for taking over the existing code, 28 items and 157 points. Four rows, R5 to R8, with their epic, their Must or Should priority, their points and their acceptance criterion. Example: upgrade to Symfony 7.4, Should, 3 points, no deprecation blocking Symfony 8.",
            legende: "Extract from the Exige product backlog, rows R5 to R8",
          },
          acquis: [
            "Prepare a project decision with an estimated backlog",
            "Know the steps of a meeting, from preparation to minutes",
            "Recognise groupthink and know how to avoid it",
          ],
          analyse: "In an IT project, many decisions are made in meetings, for example during a sprint review. The course gave me two ideas to avoid groupthink. You can ask everyone to write down their opinion before the debate, or give one person the job of criticising the proposal.",
        },
      ],
      ce: [
        {
          code: "CE6.01",
          titre: "By working as part of a multidisciplinary team",
          activites: "During my internship at IMAG, I worked with my internship supervisor, who is a system administrator. We did not have the same job.",
          traces: "Part 1 of my internship report.",
          analyse: [
            "My supervisor gave me access to the servers and explained the laboratory's needs to me. For my part, I brought my knowledge of development, such as MVC architecture and the SOLID principles.",
            "Throughout the internship, I explained my work and my choices to him. This taught me to present a development concept to someone who does not specialise in it.",
          ],
        },
        {
          code: "CE6.02",
          titre: "By supporting the implementation of IT changes",
          activites: "During my internship at IMAG, the new database had an effect on another site.",
          traces: "Part 4.3 of my internship report.",
          analyse: "Without changes, some pages of the showcase site, such as the calendar and the directory, would no longer have worked with the new database. So I reworked part of their code.",
        },
        {
          code: "CE6.03",
          titre: "By ensuring that legal constraints are respected",
          activites: "During my internship at IMAG, the tool used its users' personal data.",
          traces: "Part 2.4 of my internship report.",
          analyse: "The tool handles personal data. No password is stored, since login goes through the university's service, and the data is limited to what is necessary, as the GDPR requires. The public part must also comply with the RGAA, the French accessibility standard.",
        },
        {
          code: "CE6.04",
          titre: "By developing effective and collaborative communication",
          activites: "For the talk on the water used by data centres, four of us presented in front of the class.",
          traces: "The slide shown in AC36.02.",
          analyse: [
            "Each of us had one part of the talk, and the four had to follow on smoothly. I started mine by recalling the previous part and ended it with a question, “is France spared?”, to lead into the next one.",
            "I chose figures that are easy to remember when spoken. For example, about twenty questions put to ChatGPT represent roughly a half-litre bottle of water. I then developed two main examples, Latin America and the United States.",
          ],
        },
      ],
    },
  ],
};
