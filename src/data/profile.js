export const profile = {
  name: 'Premy Prasad',
  role: 'Full Stack Developer (MERN, PERN) & DevOps Engineer',
  experienceYears: '3.5+',
  location: 'Kollam / Thiruvananthapuram, India',
  email: 'premynithin23@gmail.com',
  phones: ['8281628220', '8590066548'],
  linkedin: 'https://www.linkedin.com/in/premy-prasad-95ab7696',
  github: 'https://github.com/PREMYPRASAD',
  summary:
    'Full Stack Developer with 3.5+ years of experience in cybersecurity R&D, building scalable web applications and backend services (MERN & PERN). Experienced in contributing to enterprise security platforms (SIEM, SOAR, EDR/XDR, UEBA, Vulnerability Assessment) and applying DevOps practices for containerization, Terraform IaC, and CI/CD deployments on GCP.',
  languages: ['English', 'Malayalam', 'Tamil'],
};

export const highlights = [
  { value: '3.5+', label: 'Years in Cybersecurity R&D' },
  { value: 'MERN / PERN', label: 'React, Node.js & Fastify APIs' },
  { value: 'CDC-ON®', label: 'SIEM, SOAR, EDR/XDR & VA' },
  { value: 'GCP + IaC', label: 'Docker, K8s, Terraform, CI/CD' },
];

export const skillGroups = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    items: ['React.js', 'Node.js', 'Fastify', 'Express.js', 'REST APIs', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'GitHub Actions (CI/CD)', 'GCP (Cloud Run)', 'AWS (Basics)', 'Git', 'Linux', 'Nginx'],
  },
  {
    id: 'cyber',
    title: 'Cybersecurity Platforms',
    items: ['SIEM / SOAR', 'EDR / XDR', 'UEBA', 'Threat Intelligence', 'Vulnerability Assessment'],
  },
  {
    id: 'data',
    title: 'Databases, Search & Analytics',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Elasticsearch', 'Python (Pandas, NumPy, Seaborn)', 'Power BI'],
  },
];

export const experience = [
  {
    role: 'Technology Innovator - R&D',
    company: 'Cibera Defence Pvt. Ltd',
    location: 'Thiruvananthapuram, India',
    period: '11/2023 – Present',
    bullets: [
      'Designed and built a product licensing service managing feature entitlements and subscription enforcement across the CDC-ON® platform.',
      'Engineered end-to-end compliance management features, delivering complete security control mapping, tracking, and reporting workflows.',
      'Developed a centralized content management module for creating, updating, and administering platform security content.',
      'Built full-stack modules, REST APIs, threat intelligence feed integrations, automated incident response workflows, and multi-tenant filtering for SIEM, SOAR, EDR/XDR, and Vulnerability Assessment.',
      'Containerized services and automated builds and deployments using Docker, Git, and CI/CD pipelines.',
      'Protected intellectual property through technical documentation, patent filing support, and engineering standards.',
    ],
  },
  {
    role: 'Junior Technology Innovator - R&D',
    company: 'Cibera Defence Pvt. Ltd',
    location: 'Thiruvananthapuram, India',
    period: '03/2023 – 10/2023',
    bullets: [
      'Developed and maintained key features for CDC-ON®, a customizable cybersecurity platform with SIEM, SOAR, and EDR/XDR capabilities.',
      'Enhanced the CDC-ON® platform with UEBA (User and Entity Behavior Analytics) and compliance controls.',
      'Tested, debugged, and redesigned existing product modules to enhance functionality, stability, and user experience.',
    ],
  },
  {
    role: 'Full Stack Developer in MEAN',
    company: 'TCSiON',
    location: 'Ernakulam, India',
    period: '01/2023 – 02/2023',
    bullets: [
      'Created and implemented a content management system for blogs.',
      'Developed functional databases, applications, and servers to support websites on the back-end.',
      'Reduced page load times by optimizing front-end assets such as JavaScript files, stylesheets, and images.',
    ],
  },
  {
    role: 'Assistant Professor',
    company: 'Younus College of Engineering',
    location: 'Kottarakkara, India',
    period: '06/2017 – 05/2018',
    bullets: [
      'Supervised graduate research projects and mentored students on academic and career development.',
      'Contributed to curriculum development, academic program assessment, and accreditation committees.',
    ],
  },
];

export const projects = [
  {
    badge: 'Enterprise Product',
    title: 'CDC-ON® Cybersecurity Platform',
    description:
      'R&D contributions across SIEM, SOAR, EDR/XDR, UEBA, Threat Intelligence, and Vulnerability Assessment — building a product licensing service, centralized content management, threat feed integrations, end-to-end compliance controls, REST APIs, and containerized deployments.',
    tags: ['Node.js', 'Fastify', 'React.js', 'PostgreSQL', 'Elasticsearch', 'Docker'],
    link: null,
  },
  {
    badge: 'DevOps & Cloud IaC',
    title: 'Cloud-Native React Portfolio on GCP',
    description:
      'Production React + Vite portfolio containerized with multi-stage Docker & Nginx, provisioned via Terraform on GCP Cloud Run & Artifact Registry, and continuously deployed with GitHub Actions.',
    tags: ['React', 'Terraform', 'GCP Cloud Run', 'GitHub Actions', 'Docker', 'Nginx'],
    link: 'https://github.com/PREMYPRASAD/premy-prasad-portfolio',
  },
  {
    badge: 'Data Science & ML',
    title: 'Data Science & Machine Learning Project',
    description:
      'End-to-end data cleaning, exploratory data analysis, statistical visualization, and predictive modeling workflow built using Python and core data libraries.',
    tags: ['Python', 'Pandas', 'NumPy', 'Seaborn', 'Power BI'],
    link: 'https://github.com/PREMYPRASAD/DSMLproject',
  },
];

export const education = [
  {
    period: '2014 – 2016',
    degree: 'Master of Engineering in Computer Science',
    institution: 'Anna University · Tirunelveli',
    meta: 'GPA: 8.0 / 10',
  },
  {
    period: '2010 – 2014',
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    institution: 'University of Kerala · Kollam',
    meta: 'GPA: 7.5 / 10',
  },
  {
    period: '2022 – 2023',
    degree: 'Full Stack Developer Professional Certificate',
    institution: 'ICT Academy of Kerala',
    meta: 'Full Stack Web Development',
  },
];

export const pipelineSteps = [
  { step: '01', title: 'Git Push', detail: 'Push React + Terraform code to GitHub main branch' },
  { step: '02', title: 'Docker Build', detail: 'Multi-stage Vite build packaged into hardened Nginx container' },
  { step: '03', title: 'Artifact Registry', detail: 'Image tagged with commit SHA & pushed to GCP Artifact Registry' },
  { step: '04', title: 'Terraform Apply', detail: 'IaC provisions & updates GCP Cloud Run with zero-downtime rollout' },
];
