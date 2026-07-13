import React from "react";
import mock01 from "../assets/images/mock01.png";
import mock02 from "../assets/images/mock02.png";
import mock03 from "../assets/images/mock03.png";
import "../assets/styles/Project.scss";

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1>Projects</h1>
      <div className="projects-grid">
        <div className="project">
          <a
            href="https://drive.google.com/file/d/1MSIjQcQjoapnqqw_yoWHaycdcJq7BEpD/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <img src={mock01} className="zoom" alt="thumbnail" width="100%" />
          </a>

          <a
            href="https://drive.google.com/file/d/1MSIjQcQjoapnqqw_yoWHaycdcJq7BEpD/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <h2>
              AI-Enhanced Task Management System with Green Computing Strategies
            </h2>
          </a>
          <span className="project-tag" aria-label="Awarded project">
            <span className="project-tag-icon" aria-hidden="true">
              🥇
            </span>
            Received the Dean's Award for Outstanding Project
          </span>
          <ul className="project-description-list">
            <li>
              A serverless AI platform that classifies tasks automatically,
              built on AWS with FastAPI and React.
            </li>
            <li>
              Fine-tuned a DistilBERT model to hit 87% accuracy while cutting
              Lambda execution time by 80% and carbon emissions by 90%.
            </li>
          </ul>
        </div>
        <div className="project">
          <a
            href="https://drive.google.com/file/d/1NiGqRn-DN4dQ-VqJMfKvgWi6eXl7isrp/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <img src={mock02} className="zoom" alt="thumbnail" width="100%" />
          </a>

          <a
            href="https://drive.google.com/file/d/1NiGqRn-DN4dQ-VqJMfKvgWi6eXl7isrp/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <h2>EV Charging Management System</h2>
          </a>
          <ul className="project-description-list">
            <li>
              A full-stack platform for managing EV charging stations, built
              with Django and React/Next.js. Deployed on AWS with Stripe
              payments and secure user authentication via Cognito.
            </li>
          </ul>
        </div>
        <div className="project">
          {/* <a
            href="https://www.datumlearn.com/"
            target="_blank"
            rel="noreferrer"
          >
            <img src={mock03} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a
            href="https://www.datumlearn.com/"
            target="_blank"
            rel="noreferrer"
          >
            <h2>Data Processing and ML in the Cloud (GCP)</h2>
          </a> */}
          <img src={mock03} className="zoom" alt="thumbnail" width="100%" />
          <h2>Data Processing and ML in the Cloud (GCP)</h2>
          <ul className="project-description-list">
            <li>
              Processed 3,600 images on Google Cloud using PySpark and
              TensorFlow. Optimized clustering and partitioning to cut execution
              time by 22%.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
export default Project;
