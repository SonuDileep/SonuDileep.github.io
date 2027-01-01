import React from "react";
import { Container } from "reactstrap";

const teachingExperience = [
  {
    title: "Graduate Teaching Assistant",
    org: "Department of Computer Science, Colorado State University",
    timeFrame: "Jan 2026 - Present",
    courses:
      "CT 303 Advanced Python (Spring 2026); CS 320 Algorithms: Theory and Practice (Fall 2026)",
    responsibilities: [
      "Build reference solutions and Python autograders for course labs, and verify each lab handout and its grader with the instructor and the teaching assistant team before release to students",
      "Grade student code quality and written reflection essays, and help students when they get stuck on a lab",
    ],
  },
];

const researchExperience = [
  {
    title: "Graduate Research Assistant",
    org: "CSU Energy Institute, Colorado State University",
    timeFrame: "Jan 2020 - Dec 2025",
    topic:
      "Computer vision for automated recognition of oil and gas infrastructure from satellite imagery",
    responsibilities: [
      "Designed and published lightweight computer vision models that detect and outline oil and gas well pads and equipment (tanks, separators, flares) from satellite imagery",
      "Built a compact detector that runs across entire states, Colorado and Wyoming, fast even on CPU, while detecting more facilities than YOLO-type detectors",
      "Found about 15% more facilities than the state regulatory inventory; created the facility databases that feed large methane emission simulation projects in Colorado",
      "Developed a QGIS + PyQt plugin for rapid annotation of Google satellite imagery",
    ],
  },
  {
    title: "Graduate Research Assistant",
    org: "Chevron-Sponsored Research, Colorado State University",
    timeFrame: "Aug 2021 - Aug 2023",
    topic: "Lightweight computer vision for flare smoke monitoring",
    responsibilities: [
      "Designed a compact custom architecture (about 49K parameters) to estimate smoke opacity on the Ringelmann scale (EPA Method 9) from flare video, combining convolutional feature extraction with Fourier-domain (AFNO) processing and a segmentation-style pretraining step",
      "Matched or beat video models with tens of millions of parameters at a tiny fraction of their size, enabling continuous on-site monitoring",
      "Generated synthetic flare scenes in Unreal Engine across varied weather and lighting; performed data cleaning and annotation",
    ],
  },
  {
    title: "Mapping Research Intern",
    org: "Magna International, MI",
    timeFrame: "May 2021 - Aug 2021",
    topic: "Mapping and localization for autonomous driving",
    responsibilities: [
      "Improved a feature detection algorithm for faster mapping and localization",
      "Suppressed duplicate features using camera pose, and annotated data for moving-object detection",
    ],
  },
  {
    title: "Research Engineer",
    org: "Humanitarian Technologies (HuT) Lab, India",
    timeFrame: "May 2017 - Dec 2017",
    topic: "Gesture-controlled and autonomous wheelchair navigation",
    responsibilities: [
      "Built hand-gesture and SLAM-based autonomous navigation using multi-sensor fusion",
      "Developed an Android app for wireless control",
    ],
  },
];

const education = [
  {
    degree: "PhD in Computer Science, Colorado State University",
    timeFrame: "Aug 2021 - Present",
  },
  {
    degree: "M.S. in Computer Engineering, Colorado State University",
    timeFrame: "Aug 2018 - May 2021",
  },
  {
    degree:
      "B.Tech. in Electronics and Communication Engineering, Amrita Vishwa Vidyapeetham",
    timeFrame: "July 2013 - May 2017",
  },
];

const skills = [
  {
    title: "Technical Skills",
    description:
      "Deep Learning, Remote Sensing, Lightweight / Efficient Model Design, 2D/3D Object Detection and Tracking, Segmentation, Feature Detection, Feature Matching, 3D Reconstruction, Structure from Motion",
  },
  { title: "Programming Languages", description: "Python, C++, MATLAB" },
  {
    title: "Libraries",
    description:
      "OpenCV, ROS, Keras, PyTorch, TensorFlow, NumPy, SciPy, Scikit-learn, Pandas, Matplotlib",
  },
  { title: "Teaching", description: "Autograder Design, Grading, Helping Students" },
  {
    title: "Other Tools",
    description: "QGIS, PyQt, Arduino, Raspberry Pi, RVIZ, Git, Unreal Engine",
  },
  {
    title: "Professional Skills",
    description: "Creativity, Critical Thinking, Problem Solving, Team Player",
  },
];

const publications = [
  {
    authors: "S. Dileep.",
    title: "Mista: Fast and Lightweight Semi-Dense Local Feature Matching.",
    rest: "Camera Calibration and Pose Estimation (CALIPOSE) Workshop, IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) Workshops, 2027. Accepted.",
  },
  {
    authors: "S. Dileep, D. J. Zimmerle, N. Blanchard.",
    title:
      "Automated Recognition of Oil and Gas Production Infrastructure Using Satellite Imagery.",
    rest: "International Journal of Applied Earth Observation and Geoinformation, 144: 104859, 2025.",
    href: "https://doi.org/10.1016/j.jag.2025.104859",
  },
  {
    authors: "D. Zimmerle, S. Dileep, C. Quinn.",
    title:
      "Unaddressed Uncertainties When Scaling Regional Aircraft Emission Surveys to Basin Emission Estimates.",
    rest: "Environmental Science & Technology, 58(15): 6575-6585, 2024.",
    href: "https://doi.org/10.1021/acs.est.3c08972",
  },
  {
    authors: "S. Dileep, D. Zimmerle, R. Beveridge, T. Vaughn.",
    title: "Automated Identification of Oil Field Features using CNNs.",
    rest: "NeurIPS 2020 Workshop on Tackling Climate Change with Machine Learning (Climate Change AI).",
    href: "https://www.climatechange.ai/papers/neurips2020/32/paper.pdf",
  },
];

const manuscripts = [
  'S. Dileep, N. Blanchard. "Localised Cross-View Information Through a Shared Spectral Map." In preparation.',
  'S. Dileep, E. Seefried, N. Blanchard. "A Lightweight Architecture for Smoke Ringelmann Number Estimation." In preparation.',
];

const patents = [
  '"Smoke Opacity Estimation System and Method." U.S. Provisional Patent Application No. 63/563,301 (pending), Colorado State University.',
];

const relevantCoursework = [
  "Machine Learning, Image Computation, Machine Learning and Adaptive Systems, Digital Image Processing, Computer Graphics, Optimization Methods, Robotic Programming, Big Data",
];

const sectionHeading = {
  borderBottom: "1px solid lightgray",
  paddingBottom: "0rem",
  marginBottom: "0.7rem",
  color: "#495871",
};

function ExperienceItem({ item }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <h6 style={{ marginBottom: "0.15rem" }}>
        {item.title}, {item.org}{" "}
        <span style={{ fontSize: "1em", fontWeight: "normal" }}>({item.timeFrame})</span>
      </h6>
      {item.topic && (
        <p style={{ margin: "0 0 0.3rem", fontStyle: "italic" }}>{item.topic}</p>
      )}
      {item.courses && (
        <p style={{ margin: "0 0 0.3rem", fontStyle: "italic" }}>Courses: {item.courses}</p>
      )}
      <ul>
        {item.responsibilities.map((responsibility, i) => (
          <li key={i}>{responsibility}</li>
        ))}
      </ul>
    </div>
  );
}

function CVPage() {
  return (
    <>
      <div className="section" style={{ backgroundColor: "white" }}>
        <div className="aboutpagebackground">
          <Container>
            <div style={{ marginTop: "10%" }}>
              <div className="owner" style={{ textAlign: "left" }}>
                <h3 style={sectionHeading}>Teaching Experience</h3>
                {teachingExperience.map((item, index) => (
                  <ExperienceItem key={index} item={item} />
                ))}
                <h3 style={sectionHeading}>Research Experience</h3>
                {researchExperience.map((item, index) => (
                  <ExperienceItem key={index} item={item} />
                ))}
                <h3 style={sectionHeading}>Publications</h3>
                <ul>
                  {publications.map((pub, index) => (
                    <li key={index}>
                      {pub.authors}
                      {' "'}
                      {pub.href ? (
                        <a href={pub.href} target="_blank" rel="noopener noreferrer">
                          {pub.title}
                        </a>
                      ) : (
                        pub.title
                      )}
                      {'" '}
                      {pub.rest}
                    </li>
                  ))}
                </ul>
                <h3 style={sectionHeading}>Manuscripts in Preparation</h3>
                <ul>
                  {manuscripts.map((manuscript, index) => (
                    <li key={index}>{manuscript}</li>
                  ))}
                </ul>
                <h3 style={sectionHeading}>Patents</h3>
                <ul>
                  {patents.map((patent, index) => (
                    <li key={index}>{patent}</li>
                  ))}
                </ul>
                <h3 style={{ borderBottom: '1px solid lightgray', paddingBottom: '0rem', marginBottom: '0.7rem', color: '#495871' }}>Education</h3>
                {education.map((edu, index) => (
                  <div key={index}>
                    <h6 style={{ marginRight: '0.5rem' }}>
                      {edu.degree}
                      <span style={{ fontSize: '1em', fontWeight: 'normal' }}> ({edu.timeFrame})</span>
                    </h6>
                  </div>
                ))}
                <h3 style={{ borderBottom: '1px solid lightgray', paddingBottom: '0rem', marginBottom: '0.7rem', color: '#495871' }}>Skills</h3>
                {skills.map((skill, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'baseline' }}>
                    <h6 style={{ marginRight: '0.5rem' }}>{skill.title}:</h6>
                    <p style={{ marginBottom: 0 }}>{skill.description}</p>
                  </div>
                ))}
                <h3 style={{ borderBottom: '1px solid lightgray', paddingBottom: '0rem', marginBottom: '0.7rem', color: '#495871' }}>Relevant Coursework</h3>
                {relevantCoursework.map((course, index) => (
                  <p key={index}>{course}</p>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}

export default CVPage;
