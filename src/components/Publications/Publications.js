import React from "react";
import { Container } from "reactstrap";
import "./Publications.css";
import mista from "../../assets/images/mista.jpg";
import jag2025 from "../../assets/images/jag2025.jpg";
import neurips2020 from "../../assets/images/neurips2020.jpg";
import spectral from "../../assets/images/spectral.jpg";
import smoke from "../../assets/images/smoke.jpg";
import est2024 from "../../assets/images/est2024.jpg";

// This name is shown in bold in every author list.
const ME = "S. Dileep";

// How to add a paper: copy one block below, put it at the top of its list,
// and change the text. Put the figure in src/assets/images and import it above.
//   links: each one becomes a button, for example { label: "Code", href: "..." }.
//   badge: optional small label after the venue, for example badge: "Accepted".
//   note:  optional small line under the description.
//   wide:  optional, wide: true puts the figure above the text.
const published = [
  {
    title: "Mista: Fast and Lightweight Semi-Dense Local Feature Matching",
    authors: ["S. Dileep"],
    venue:
      "CALIPOSE Workshop, IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) 2027",
    description:
      "A semi-dense matcher that runs all self- and cross-attention at 1/64 of the input resolution and uses Fourier token mixing for global context at high resolution. It runs faster than existing semi-dense matchers and generalizes to unseen indoor scenes after training only on outdoor data.",
    figure: mista,
    figureAlt: "Mista correspondences on an outdoor and an indoor image pair",
    links: [
      {
        label: "Paper",
        href: "https://openaccess.thecvf.com/content/WACV2027W/CALIPOSE/papers/Dileep_Mista_Fast_and_Lightweight_Semi-Dense_Local_Feature_Matching_WACVW_2027_paper.pdf",
      },
      { label: "Code", href: "https://github.com/SonuDileep/mista-feature_matching" },
    ],
  },
  {
    title:
      "Automated Recognition of Oil and Gas Production Infrastructure Using Satellite Imagery",
    authors: ["S. Dileep", "D. J. Zimmerle", "N. Blanchard"],
    venue: "International Journal of Applied Earth Observation and Geoinformation, 2025",
    description:
      "A lightweight dual-branch model that combines a few convolutional layers with Adaptive Fourier Neural Operators to outline oil and gas facilities and detect on-site equipment in 30 cm satellite imagery. Compared with regulatory reporting, it identifies more facilities and describes them in more detail.",
    figure: jag2025,
    figureAlt: "Predicted facility regions and detected equipment on satellite image tiles",
    links: [
      { label: "Paper", href: "https://doi.org/10.1016/j.jag.2025.104859" },
      { label: "Dataset", href: "https://doi.org/10.5281/zenodo.15103476" },
    ],
  },
  {
    title:
      "Unaddressed Uncertainties When Scaling Regional Aircraft Emission Surveys to Basin Emission Estimates",
    authors: ["D. Zimmerle", "S. Dileep", "C. Quinn"],
    venue: "Environmental Science & Technology, 2024",
    description:
      "An analysis of an aircraft methane survey in the Denver-Julesburg basin that measures how often detected plumes come from known maintenance activity, using 5,910 maintenance events reported by seven study partners over six weeks.",
    figure: est2024,
    figureAlt:
      "Aircraft flight lines, detected plumes and known emission events on one survey day",
    links: [{ label: "Paper", href: "https://doi.org/10.1021/acs.est.3c08972" }],
  },
  {
    title: "Automated Identification of Oil Field Features using CNNs",
    authors: ["S. Dileep", "D. Zimmerle", "R. Beveridge", "T. Vaughn"],
    venue: "NeurIPS 2020 Workshop on Tackling Climate Change with Machine Learning",
    description:
      "CNN-based detection of well pads and site equipment in satellite imagery of the DJ Basin, Colorado.",
    figure: neurips2020,
    figureAlt: "Detected well sites across the DJ Basin in satellite imagery",
    links: [
      {
        label: "Paper",
        href: "https://www.climatechange.ai/papers/neurips2020/32/paper.pdf",
      },
    ],
  },
];

const inPreparation = [
  {
    title: "Localised Cross-View Information Through a Shared Spectral Map",
    authors: ["S. Dileep", "N. Blanchard"],
    venue: "Manuscript in preparation",
    description:
      "A cross-view operator that exchanges information between two images through a Fourier transform over view and space, without comparing tokens across the images. In a transfer experiment, a mask placed in one image has to be recovered in the other, and the operator is the only path between them.",
    figure: spectral,
    figureAlt:
      "A mask injected into image A is recovered in image B through the joint spectrum of the pair",
    links: [],
  },
  {
    title: "A Lightweight Architecture for Smoke Ringelmann Number Estimation",
    authors: ["S. Dileep", "E. Seefried", "N. Blanchard"],
    venue: "Manuscript in preparation",
    description:
      "A compact model of about 49K parameters that estimates flare smoke opacity on the Ringelmann scale (EPA Method 9) from video, combining convolutional feature extraction with Fourier-domain (AFNO) processing.",
    note: "Related patent: Smoke Opacity Estimation System and Method, U.S. Provisional Patent Application No. 63/563,301 (pending), Colorado State University.",
    figure: smoke,
    figureAlt: "Smoke-school stack releasing dark and white smoke at different opacities",
    links: [],
  },
];

const earlierWork = [
  {
    title: "Deep Learning for an Inventory of Small to Midsize Volcanic Edifices on Mars",
    href: "https://www.hou.usra.edu/meetings/lpsc2021/pdf/1626.pdf",
    venue: "52nd Lunar and Planetary Science Conference (LPSC), 2021, poster",
  },
  {
    title:
      "Design, Implementation and Analysis of a Low Cost Drawing Bot for Educational Purpose",
    href: "https://www.amrita.edu/publication/design-implementation-and-analysis-low-cost-drawing-bot-educational-purpose",
    venue: "International Journal of Pure and Applied Mathematics",
  },
];

function Authors({ names }) {
  return (
    <p className="pub-authors">
      {names.map((name, i) => (
        <React.Fragment key={name}>
          {name === ME ? <strong>{name}</strong> : name}
          {i < names.length - 1 ? ", " : ""}
        </React.Fragment>
      ))}
    </p>
  );
}

function PubCard({ pub }) {
  return (
    <div className={pub.figure ? (pub.wide ? "pub wide" : "pub") : "pub no-figure"}>
      {pub.figure && (
        <div className="pub-figure">
          <img src={pub.figure} alt={pub.figureAlt} loading="lazy" />
        </div>
      )}
      <div>
        <h4 className="pub-title">{pub.title}</h4>
        <Authors names={pub.authors} />
        <p className="pub-venue">
          {pub.venue}
          {pub.badge && (
            <span className={pub.badge === "Accepted" ? "pub-badge" : "pub-badge muted"}>
              {pub.badge}
            </span>
          )}
        </p>
        <p className="pub-desc">{pub.description}</p>
        {pub.note && <p className="pub-note">{pub.note}</p>}
        {pub.links.length > 0 && (
          <div className="pub-links">
            {pub.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PublicationsPage() {
  return (
    <div className="section" style={{ backgroundColor: "white" }}>
      <div className="aboutpagebackground">
        <Container>
          <div className="pubs-page" style={{ marginTop: "6rem" }}>
            <h3 className="pubs-section-title" style={{ marginTop: 0 }}>
              Publications
            </h3>
            {published.map((pub) => (
              <PubCard key={pub.title} pub={pub} />
            ))}
            <h3 className="pubs-section-title">Manuscripts in Preparation</h3>
            {inPreparation.map((pub) => (
              <PubCard key={pub.title} pub={pub} />
            ))}
            <h3 className="pubs-section-title">Earlier Work</h3>
            <ul className="pubs-other">
              {earlierWork.map((item) => (
                <li key={item.title}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                  , {item.venue}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default PublicationsPage;
