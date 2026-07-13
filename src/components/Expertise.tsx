import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

// update the following labelsFirst: Tech stack: C#, .NET, TypeScript, JavaScript, Angular, React, Python, Django, FastAPI, CSS, SQL
const labelsFirst = [
    "C#",
    ".NET",
    "TypeScript",
    "JavaScript",
    "Angular",
    "React",
    "Python",
    "Django",
    "FastAPI",
    "CSS",
    "SQL",
    "MySQL",
    "Microsoft SQL Server",
    "PostgreSQL",
    "Postman"
];

const labelsSecond = [
   "AWS Lambda",
   "Amazon DynamoDB",
   "Amazon S3",
   "Amazon CloudWatch",
   "Amazon ECR",
   "Amazon RDS",
   "Amazon Cognito",
   "Microsoft Azure DevOps",
   "Microsoft Azure Application Insights",
   "Google Cloud Platform (GCP)",
   "Docker",
   "Git",
   "GitHub",
   "Github Actions",
   "Vercel"
];

const labelsThird = [
    "Python",
    "PyTorch",
    "ONNX Runtime",
    "DistilBERT",
    "Hugging Face",
    "PySpark",    
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    <p>I've spent three years building full-stack applications in enterprise fintech, contributing to a banking platform used by clients across Europe. I work across the stack, from C# and .NET backend services to Angular and React frontends, and I've also built full applications from scratch using Python frameworks like Django and FastAPI.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>Cloud & DevOps</h3>
                    <p>I design and deploy cloud-native applications on AWS and Azure, including serverless architectures. For my dissertation, I containerized a full ML dependency stack and deployed it across four AWS Lambda functions using a single reusable image via ECR. I also have experience with CI/CD delivery in Agile teams using Azure DevOps.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>AI</h3>
                    <p>I've worked on applied AI projects, including a serverless task manager that I fine-tuned DistilBERT model to classify software issues with 87% accuracy, cutting Lambda execution time by 80% and carbon emissions by 90%. I've also built an image processing pipeline using PySpark Google Cloud, reducing execution time by 22% through data partitioning.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="skills-footer">
                <a href="#skills" className="skills-link">You can find all skills below ↓</a>
            </div>
        </div>
    </div>
    );
}

export default Expertise;