import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'
import universityOfLondonLogo from '../assets/images/university-of-london-logo.png'
import sabanci from '../assets/images/sabanci-logo.png'

function Education() {
  return (
    <div id="education">
      <div className="items-container">
        <h1>Education</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="Sep 2024 – Oct 2025"
            iconStyle={{ background: '#44bbbb', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <div className="education-logo-container">
              <img src={universityOfLondonLogo} alt="University of London" className="uni-logo-header-city" />
            </div>
            <h3 className="vertical-timeline-element-title">MSc in Software Engineering with Cloud Computing</h3>
            <p>
              <b>Grade:</b> Distinction <br></br>
              <b>Key modules:</b> Advanced Databases, Cloud Computing, Software Systems Design, Big Data, Concurrency
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Sep 2016 – Feb 2021"
            iconStyle={{ background: '#44bbbb', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <div className="education-logo-container">
              <img src={sabanci} alt="Sabancı University" className="uni-logo-header-sabanci" />
            </div>
            <h3 className="vertical-timeline-element-title">BSc in Computer Science and Engineering</h3>
            <p>
              <b>Grade:</b> Upper Second Class (2:1) <br></br>
              <b>Key modules:</b> Software Engineering, Database Systems, Data Structures, Algorithms
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Education;
