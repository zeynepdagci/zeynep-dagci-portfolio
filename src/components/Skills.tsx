import React from "react";
import '../assets/styles/Skills.scss'

interface Skill {
  name: string;
  logo: string;
}

function Skills() {
  const skillsData = {
    languages: [
      { name: 'C#', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/csharp/csharp-original.svg' },
      { name: 'Python', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
      { name: 'TypeScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg' },
      { name: 'JavaScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg' },
      { name: 'SQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg' }
    ],
    frameworks: [
      { name: '.NET', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/dot-net/dot-net-original.svg' },
      { name: 'Angular', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg' },
      { name: 'React', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg' },
      { name: 'Django', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/django/django-plain.svg' },
      { name: 'FastAPI', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg' },
      { name: 'CSS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg' }
    ],
    cloud: [
      { name: 'AWS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { name: 'Azure', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg' },
      { name: 'Docker', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg' },
      { name: 'GitHub', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg' },
      { name: 'Vercel', logo: 'https://www.svgrepo.com/show/327408/logo-vercel.svg' }
    ],
    databases: [
      { name: 'MySQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg' },
      { name: 'PostgreSQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg' },
      { name: 'SQL Server', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' }
    ]
  };

  const SkillCategory = ({ title, skills }: { title: string; skills: Skill[] }) => (
    <div className="skill-category">
      <h3 className="skill-category-title">{title}</h3>
      <div className="skills-grid">
        {skills.map((skill: Skill, idx: number) => (
          <div key={idx} className="skill-item">
            <img src={skill.logo} alt={skill.name} className="skill-logo" title={skill.name} />
            <p className="skill-name">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div id="skills">
      <div className="items-container">
        <h1>Skills</h1>
        
        <SkillCategory title="Programming Languages" skills={skillsData.languages} />
        <SkillCategory title="Frameworks & Libraries" skills={skillsData.frameworks} />
        <SkillCategory title="Cloud & DevOps" skills={skillsData.cloud} />
        <SkillCategory title="Databases" skills={skillsData.databases} />
      </div>
    </div>
  );
}

export default Skills;
