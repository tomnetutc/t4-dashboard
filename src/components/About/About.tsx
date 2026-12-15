import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SiteFooter from '../SiteFooter/SiteFooter';
import mohammed from '../../images/HeadShots/mohammed.jpg';
import ibatur from '../../images/HeadShots/ibatur.jpg';
import rpendyala from '../../images/HeadShots/rpendyala.png';
import './About.css';

// Same page structure as the CARE About page: section links on the left, content on the right.
const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'data-source', label: 'Data Source' },
  { id: 'team', label: 'Team' },
  { id: 'citations', label: 'Citations' },
];

const TEAM = [
  { name: 'Mohammed Zaid', role: 'Lead Developer', org: 'Arizona State University', img: mohammed, href: 'https://www.linkedin.com/in/mohammedzaid1609/' },
  { name: 'Irfan Batur, PhD', role: 'Principal Investigator', org: 'Arizona State University', img: ibatur, href: 'https://search.asu.edu/profile/3243599' },
  { name: 'Ram M. Pendyala, PhD', role: 'Chief Science Officer', org: 'Arizona State University', img: rpendyala, href: 'https://search.asu.edu/profile/980477' },
];

// T4 Survey team, as listed on the TOMNET T4 Survey page and the dataset record.
const COLLECTION_FACULTY = [
  'Sara Khoeini (Project Director), Arizona State University',
  'Ram M. Pendyala, Arizona State University',
  'Deborah Salon, Arizona State University',
  'Irfan Batur, Arizona State University',
  'Giovanni Circella, Georgia Tech',
  'Patricia L. Mokhtarian, Georgia Tech',
  'Chandra R. Bhat, The University of Texas at Austin',
  'Michael Maness, University of South Florida',
  'Nikhil Menon, University of South Florida',
];
const COLLECTION_STUDENTS = [
  'Denise Capasso da Silva, Arizona State University',
  'Tassio B. Magassy, Arizona State University',
  'Yongsung Lee, Georgia Tech',
  'Felipe Dias, The University of Texas at Austin',
  'Shuqing Kang, The University of Texas at Austin',
];

const REGIONS = [
  { region: 'Phoenix, AZ', university: 'Arizona State University', n: '1,052' },
  { region: 'Atlanta, GA', university: 'Georgia Tech', n: '1,026' },
  { region: 'Austin, TX', university: 'The University of Texas at Austin', n: '1,127' },
  { region: 'Tampa, FL', university: 'University of South Florida', n: '260' },
];

const SURVEY_SECTIONS = [
  'General lifestyle attitudes (technology, environment, privacy, and transit orientation)',
  'Current travel behavior (commute mode and frequency, long-distance travel, telework, and delivery services)',
  'Residential choice preferences',
  'Vehicle ownership, driver licensing, and advanced driver assistance features',
  'Ridehailing, carsharing, bikesharing, and e-scooters: familiarity, use, and barriers',
  'Autonomous vehicles: familiarity, perceptions, willingness to pay, and expected impacts',
  'Stated preference experiments (private vs. shared rides, AV adoption, in-vehicle activities, and mode ranking)',
  'Socio-demographic and household characteristics',
];

type Cite = { text: React.ReactNode; url: string };

const DATASET: Cite[] = [
  {
    text: <>Khoeini, S., Capasso da Silva, D., Batur, I., Salon, D., Lee, Y., Circella, G., Dias, F., Kang, S., Menon, N., Maness, M., Pendyala, R.M., Bhat, C.R. and Mokhtarian, P.L., 2024. TOMNET/D-STOP Transformative Technologies in Transportation (T4) Survey. <em>ASU Library Research Data Repository</em>, V1.</>,
    url: 'https://doi.org/10.48349/ASU/XUP56G',
  },
];

const REPORTS: Cite[] = [
  {
    text: <>Khoeini, S., Pendyala, R.M., Capasso da Silva, D., Dias, F., Lee, Y., Salon, D., Circella, G. and Maness, M., 2018. Attitudes towards emerging mobility options and technologies – Phase 1: Survey design. <em>TOMNET University Transportation Center</em>.</>,
    url: 'https://rosap.ntl.bts.gov/view/dot/68116',
  },
  {
    text: <>Khoeini, S., Pendyala, R.M., Capasso da Silva, D., Lee, Y., Dias, F., Salon, D., Circella, G. and Maness, M., 2019. Attitudes towards emerging mobility options and technologies – Phase 2: Pilot and full survey deployment. <em>TOMNET University Transportation Center</em>.</>,
    url: 'https://rosap.ntl.bts.gov/view/dot/65847',
  },
  {
    text: <>Khoeini, S., Pendyala, R.M., Capasso da Silva, D., Batur, I., Magassy, T.B. and Sharda, S., 2020. Attitudes towards emerging mobility options and technologies – Phase 3: Survey data compilation, and analysis. <em>TOMNET University Transportation Center</em>.</>,
    url: 'https://rosap.ntl.bts.gov/view/dot/65848',
  },
];

// Peer-reviewed papers that use T4 Survey data (newest first).
const PAPERS: Cite[] = [
  {
    text: <>Batur, I., Mondal, A., Alhassan, V.O., Asmussen, K.E., Bhat, C.R. and Pendyala, R.M., 2026. The induced demand implications of alternative adoption modalities of automated vehicles. <em>Transport Policy</em>, 175, p.103879.</>,
    url: 'https://doi.org/10.1016/j.tranpol.2025.103879',
  },
  {
    text: <>Kim, I., Lee, Y., Mokhtarian, P.L. and Circella, G., 2026. How will people spend travel time in autonomous vehicles? A four-region study focusing on heterogeneous preferences. <em>Transportation</em>, 53(6), pp.3981–4019.</>,
    url: 'https://doi.org/10.1007/s11116-025-10627-4',
  },
  {
    text: <>Magassy, T.B., Batur, I., Mondal, A., Asmussen, K.E., Bhat, C.R. and Pendyala, R.M., 2024. Multidimensional analysis of willingness to share rides in a future of autonomous vehicles. <em>Transportation Research Record</em>, 2678(6), pp.865–880.</>,
    url: 'https://doi.org/10.1177/03611981231201111',
  },
  {
    text: <>Batur, I., Dirks, A.C., Mondal, A., Bhat, C.R. and Pendyala, R.M., 2024. Does ridehailing use affect vehicle ownership or vice versa? An exploratory investigation of the relationship using a latent market segmentation approach. <em>Transportation Research Record</em>, 2678(3), pp.252–265.</>,
    url: 'https://doi.org/10.1177/03611981231179470',
  },
  {
    text: <>Batur, I., Asmussen, K.E., Mondal, A., Khoeini, S., Magassy, T.B., Pendyala, R.M. and Bhat, C.R., 2023. Understanding interest in personal ownership and use of autonomous vehicles for running errands: An exploration using a joint model incorporating attitudinal constructs. <em>Transportation Research Record</em>, 2677(2), pp.541–554.</>,
    url: 'https://doi.org/10.1177/03611981221107643',
  },
  {
    text: <>Magassy, T.B., Batur, I., Mondal, A., Asmussen, K.E., Khoeini, S., Pendyala, R.M. and Bhat, C.R., 2022. Influence of mode use on level of satisfaction with daily travel routine: A focus on automobile driving in the United States. <em>Transportation Research Record</em>, 2676(10), pp.1–15.</>,
    url: 'https://doi.org/10.1177/03611981221088199',
  },
  {
    text: <>Kang, S., Mondal, A., Bhat, A.C. and Bhat, C.R., 2021. Pooled versus private ride-hailing: A joint revealed and stated preference analysis recognizing psycho-social factors. <em>Transportation Research Part C: Emerging Technologies</em>, 124, p.102906.</>,
    url: 'https://doi.org/10.1016/j.trc.2020.102906',
  },
  {
    text: <>Dannemiller, K.A., Mondal, A., Asmussen, K.E. and Bhat, C.R., 2021. Investigating autonomous vehicle impacts on individual activity-travel behavior. <em>Transportation Research Part A: Policy and Practice</em>, 148, pp.402–422.</>,
    url: 'https://doi.org/10.1016/j.tra.2021.04.006',
  },
  {
    text: <>Asmussen, K.E., Mondal, A. and Bhat, C.R., 2020. A socio-technical model of autonomous vehicle adoption using ranked choice stated preference data. <em>Transportation Research Part C: Emerging Technologies</em>, 121, p.102835.</>,
    url: 'https://doi.org/10.1016/j.trc.2020.102835',
  },
];

const CitationList: React.FC<{ items: Cite[] }> = ({ items }) => (
  <>
    {items.map((c) => (
      <div key={c.url} className="t4-about-citation">
        {c.text}{' '}
        <a href={c.url} target="_blank" rel="noopener noreferrer">{c.url.replace(/^https:\/\//, '')}</a>
      </div>
    ))}
  </>
);

const NAV_OFFSET = 57 + 24; // fixed navbar + breathing room

const About: React.FC = () => {
  const location = useLocation();
  const [active, setActive] = useState('about');

  // Highlight the section currently in view.
  useEffect(() => {
    const onScroll = () => {
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top - NAV_OFFSET <= 40) current = s.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = SECTIONS[SECTIONS.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Support links such as #/about#data-source from the homepage.
  useEffect(() => {
    const id = location.hash.replace('#', '');
    if (id) {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET, behavior: 'auto' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET, behavior: 'smooth' });
    setActive(id);
  };

  return (
    <div className="t4-about-page">
      <aside className="t4-about-sidebar">
        <nav>
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#/about#${s.id}`} onClick={(e) => goTo(e, s.id)}
                  className={active === s.id ? 'active' : ''} aria-current={active === s.id ? 'true' : undefined}>
                  <span className="t4-about-indicator" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="t4-about-content">
        <section>
          <h3 id="about" className="t4-about-head">About</h3>
          <p>
            The T4 Dashboard (Transformative Transportation Technologies Survey Dashboard) is an open-source platform designed to
            provide insights into how people use, adapt to, and view emerging transportation technologies, including
            ridehailing, shared mobility services, and autonomous vehicles. The platform uses data from the TOMNET
            Transformative Transportation Technologies (T4) Survey, which was collected in 2019 from 3,465 residents of
            the Phoenix, Atlanta, Austin, and Tampa metropolitan areas. The T4 Dashboard is sponsored by{' '}
            <a href="https://tbd.ctr.utexas.edu/" target="_blank" rel="noopener noreferrer">The National Center for Understanding Future Travel Behavior and Demand (TBD)</a>,
            a University Transportation Center funded by the U.S. Department of Transportation, and is housed within the
            Center's <a href="https://tbd-center.github.io/" target="_blank" rel="noopener noreferrer">Travel Behavior Data (TBD) Hub</a>,
            which brings a variety of dashboards into a single unified platform, providing a one-stop shop for data-driven
            insights on travel behavior and demand. The T4 Dashboard was developed primarily by the{' '}
            <a href="https://tomnet-utc.engineering.asu.edu/" target="_blank" rel="noopener noreferrer">TOMNET Transportation Center</a>{' '}
            group at Arizona State University.
          </p>
        </section>

        <section>
          <h3 id="data-source" className="t4-about-head">Data Source</h3>
          <p>
            The TOMNET Transformative Transportation Technologies (T4) Survey was conducted in 2019 by four universities
            of the TOMNET and D-STOP Tier 1 University Transportation Centers, namely Arizona State University, Georgia
            Tech, The University of Texas at Austin, and the University of South Florida. The survey was designed to
            understand traveler attitudes, behaviors, and mobility and lifestyle choices in the context of new mobility
            services and rapidly evolving transportation technologies. An identical survey was administered in the four
            metropolitan regions of Phoenix, Atlanta, Austin, and Tampa.
          </p>
          <p>
            A pilot survey was deployed in Fall 2018 in Maricopa County, Arizona, and tested two survey instrument
            methods, a paper survey and an online questionnaire, with 262 complete responses. Because the online
            responses were more complete and far less costly and time-intensive to collect, the full deployment from
            June to December 2019 was conducted only in online format, mainly based on random address-based samples. A
            total of 3,465 valid responses were obtained across the four regions, and the final data set contains 730
            variables.
          </p>
          <table className="t4-about-table">
            <thead>
              <tr><th>Region</th><th>Survey institution</th><th className="num">Valid responses</th></tr>
            </thead>
            <tbody>
              {REGIONS.map((r) => (
                <tr key={r.region}><td>{r.region}</td><td>{r.university}</td><td className="num">{r.n}</td></tr>
              ))}
              <tr className="total"><td>Total</td><td /><td className="num">3,465</td></tr>
            </tbody>
          </table>
          <p>The survey includes detailed questions across the following sections:</p>
          <ul className="t4-about-list">
            {SURVEY_SECTIONS.map((s) => <li key={s}>{s}</li>)}
          </ul>

          <h4 className="t4-about-subhead">Survey Documentation and Data Download</h4>
          <p>
            More details about the T4 Survey, including the survey instruments, project reports, and the "ABCs of Future
            Mobility" webinar series, are available on the{' '}
            <a href="https://tomnet-utc.engineering.asu.edu/data/t4-survey/" target="_blank" rel="noopener noreferrer">TOMNET T4 Survey page</a>.
            The complete T4 Survey data set, codebook, and supporting documentation can be downloaded from the ASU
            Library Research Data Repository:
          </p>
          <p className="t4-about-download">
            📄 <a href="https://doi.org/10.48349/ASU/XUP56G" target="_blank" rel="noopener noreferrer">Download the T4 Survey data set (ASU Research Data Repository)</a>
          </p>

          <div className="t4-about-ack">
            <h4>Data Collection Team</h4>
            <p>
              The T4 Survey was designed and administered by a team of researchers from the four universities, who
              developed the survey instrument, coordinated data collection across the four regions, and compiled and
              documented the final data set.
            </p>
            <div className="t4-about-ack-cols">
              <p><strong>Faculty:</strong><br />{COLLECTION_FACULTY.map((n) => <React.Fragment key={n}>{n}<br /></React.Fragment>)}</p>
              <p><strong>Students:</strong><br />{COLLECTION_STUDENTS.map((n) => <React.Fragment key={n}>{n}<br /></React.Fragment>)}</p>
            </div>
          </div>
        </section>

        <section>
          <h3 id="team" className="t4-about-head">Team</h3>
          <div className="t4-team">
            {TEAM.map((m) => (
              <a key={m.name} href={m.href} target="_blank" rel="noopener noreferrer" className="t4-team-card">
                <img src={m.img} alt={m.name} />
                <span className="t4-team-name">{m.name}</span>
                <span>{m.role}</span>
                <span>{m.org}</span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h3 id="citations" className="t4-about-head">Citations</h3>
          <p>
            <strong>Note:</strong> When using any material from this dashboard, please consider citing the T4 Survey
            data set and survey reports, as well as the relevant publications that use the T4 Survey data, listed below.
          </p>
          <h4 className="t4-about-subhead">T4 Survey Data Set</h4>
          <CitationList items={DATASET} />
          <h4 className="t4-about-subhead">Survey Reports</h4>
          <CitationList items={REPORTS} />
          <h4 className="t4-about-subhead">Publications Using the T4 Survey Data</h4>
          <CitationList items={PAPERS} />
        </section>
      </div>

      <div className="t4-about-footer"><SiteFooter /></div>
    </div>
  );
};

export default About;
