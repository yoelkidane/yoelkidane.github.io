// src/data/files.js
// Portfolio content mapped to a VS Code-like file tree.

export const FILES = [
  // --- ROOT / ABOUT / TOP-LEVEL PAGES ---------------------------------------
  {
    path: 'yoels-portfolio/README.md',
    kind: 'page',
    template: 'about',
    name: 'Yoel Kidane',
    photo: '/headshot.jpg',
    roleLine:
      'CS @ The University of Texas at Dallas • MLT • NSBE • ColorStack',
  },

  {
    path: 'yoels-portfolio/work-experience.md',
    kind: 'page',
    template: 'experience',
    title: 'work experience',
  },

  {
    path: 'yoels-portfolio/resume.pdf',
    kind: 'page',
    template: 'resume',
    name: 'Yoel Kidane',
    href: '/yoel_kidane_resume.pdf',
  },

  // PROJECTS

  {
    path: 'yoels-portfolio/projects/VS Portfolio',
    kind: 'page',
    template: 'vsportfolio',
    title: 'VS Portfolio',
    tagline: 'This website! A VS Code themed interactive portfolio.',
    stack: ['React', 'Vite', 'Zustand', 'Tailwind'],
  },

  {
    path: 'yoels-portfolio/projects/Autonomous RL Agent',
    kind: 'page',
    template: 'rlagent',
    title: 'Autonomous RL Agent',
    tagline:
      'A Rocket League-playing agent trained with PPO and RLGym.',
    stack: ['Python', 'PyTorch', 'RLGym', 'Weights & Biases'],
  },

  {
    path: 'yoels-portfolio/projects/Wiki-Link',
    kind: 'page',
    template: 'wikilink',
    title: 'Wiki-Link',
    tagline: 'A fast-paced Wikipedia navigation game.',
    stack: [
      'Python',
      'Flask',
      'JavaScript',
      'HTML/CSS',
      'SQLite',
      'REST API',
    ],
    links: [
      {
        href: 'https://github.com/yoelkidane/wiki-link',
        label: 'Repo',
        icon: 'codicon codicon-github',
      },
      {
        href: 'https://wiki-link-1f323c2bcfe6.herokuapp.com/',
        label: 'Play Here!',
        icon: 'codicon codicon-globe',
      },
    ],
    meta: [
      { label: 'Mode', value: 'Shared Game' },
      { label: 'Best internal run', value: '5 clicks · 00:51' },
    ],
    shots: [
      {
        src: '/wiki-link-sc1.png',
        caption:
          'Win screen showing final score and path taken.',
      },
      {
        src: '/wiki-link-sc2.png',
        caption:
          'Shareable run link so friends can attempt the same challenge.',
      },
    ],
  },

  {
    path: 'yoels-portfolio/projects/Sentence Builder',
    kind: 'page',
    template: 'sentencebuilder',
    title: 'Sentence Builder',
    tagline:
      'A JavaFX workbench for corpus-backed sentence generation and autocomplete.',
    stack: ['Java', 'JavaFX', 'MySQL', 'Gradle'],
    links: [
      {
        href: 'https://github.com/yousefbali/SentenceBuilder/',
        label: 'Repo',
        icon: 'codicon codicon-github',
      },
    ],
    shots: [],
  },

  {
    path: 'yoels-portfolio/projects/Airport Simulator',
    kind: 'page',
    template: 'airport',
    title: 'Airport Simulator',
    tagline:
      'Passenger Service System Simulation showcasing full-stack CRUD operations.',
    stack: ['Python', 'FastAPI', 'React', 'Vite', 'Tailwind', 'Docker'],
    links: [
      {
        href: 'https://github.com/rudyg16/airport',
        label: 'Repo',
        icon: 'codicon codicon-github',
      },
    ],
    shots: [
      {
        src: '/airport_erd.png',
        caption:
          'Entity-Relationship Diagram showing the database schema for the Airport Simulator.',
      },
    ],
    snippet: {
      lang: 'python',
      filename: 'flights/routes.py',
      code: `@router.get("/search")
def search_flights(
    arrival_city: Optional[str] = None,
    depart_city: Optional[str] = None,
    airline_name: Optional[str] = None,
    date: Optional[str] = None,          # 'YYYY-MM-DD'
    min_depart_time: Optional[str] = None  # 'HH:MM:SS'
):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM flight WHERE 1=1"
    params: list[Any] = []

    if arrival_city:
        query += " AND arrival_city LIKE %s"
        params.append(f"%{arrival_city}%")
    if depart_city:
        query += " AND depart_city LIKE %s"
        params.append(f"%{depart_city}%")
    if airline_name:
        query += " AND airline_name = %s"
        params.append(airline_name)
    if date:
        query += " AND DATE(depart_time) = %s"
        params.append(date)
    if min_depart_time:
        query += " AND TIME(depart_time) >= %s"
        params.append(min_depart_time)

    cursor.execute(query, tuple(params))
    flights = cursor.fetchall()
    for f in flights:
        for k in ["depart_time", "arrival_time"]:
            if f.get(k):
                f[k] = str(f[k])

    cursor.close()
    conn.close()
    return JSONResponse(content=flights)`,
      highlight: [],
    },
  },

  // Work in Progress Projects

  {
    path: 'yoels-portfolio/projects/WIP/Frontier Brain',
    kind: 'page',
    template: 'frontierbrain',
    title: 'Frontier Brain (WIP)',
    tagline:
      'A modern battle-planning assistant powered by Pokémon Showdown.',
    stack: ['Python', 'scikit-learn', 'NumPy', 'Gymnasium', 'Poke-Env'],
    links: [],
    shots: [],
  },

  {
    path: 'yoels-portfolio/projects/WIP/LePredict',
    kind: 'page',
    template: 'lepredict',
    title: 'LePredict (WIP)',
    tagline:
      'NBA-focused machine learning experiments for stat and outcome prediction.',
    stack: ['Python', 'Pandas', 'scikit-learn', 'React', 'Discord/ X Bots'],
  },

  // Contact Me

  {
    path: 'yoels-portfolio/contact-me.sh',
    kind: 'page',
    template: 'contactme',
    title: 'contact me',
  },
]
