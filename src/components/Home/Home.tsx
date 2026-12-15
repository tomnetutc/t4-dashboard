import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SiteFooter from '../SiteFooter/SiteFooter';
import { US_VIEWBOX, US_NATION_PATH, US_STATE_BORDERS_PATH, CITY_POINTS } from './usMap';
import './Home.css';

const AttitudesIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0E7490" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a7 7 0 0 1 7 7c0 3-1.8 5.6-4.4 6.8V18h-2v2h2v2h-4v-2h2v-2h-.6C9.2 17.3 5 14.4 5 9a7 7 0 0 1 7-7z"/>
    <circle cx="15" cy="6" r="1" fill="#0E7490" stroke="none"/>
  </svg>
);

const HouseholdIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0E7490" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const TravelIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0E7490" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const MobilityIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0E7490" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2"/>
    <line x1="12" y1="18" x2="12.01" y2="18"/>
    <path d="M9 6h6M9 10h6M9 14h4"/>
  </svg>
);

const AVIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0E7490" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <path d="M8 21h8M12 17v4"/>
    <circle cx="8.5" cy="10" r="1.5" fill="#0E7490" stroke="none"/>
    <circle cx="15.5" cy="10" r="1.5" fill="#0E7490" stroke="none"/>
  </svg>
);

const DemographicsIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0E7490" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="8" r="3.2"/>
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>
    <circle cx="17" cy="9" r="2.4"/>
    <path d="M15.5 14.2c.5-.1 1-.2 1.5-.2 2.8 0 5 2.2 5 5"/>
  </svg>
);

const SPIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0E7490" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const SECTIONS = [
  {
    id: 'attitudes',
    path: '/attitudes/environmental',
    icon: <AttitudesIcon />,
    title: 'General Attitudes & Preferences',
    desc: 'Lifestyle attitudes on technology, environment, privacy, and transit — 28 Likert-scale statements capturing how values shape travel choices.',
    tag: '28 attitude variables',
  },
  {
    id: 'mobility',
    path: '/mobility/familiarity',
    icon: <MobilityIcon />,
    title: 'Mobility on Demand',
    desc: 'Ridehailing (Uber/Lyft), carsharing, bikesharing, and e-scooter familiarity, usage frequency, and adoption barriers.',
    tag: 'Ridehailing · Sharing',
  },
  {
    id: 'av',
    path: '/av/familiarity',
    icon: <AVIcon />,
    title: 'Autonomous Vehicles',
    desc: 'AV awareness, comfort levels, safety perceptions, willingness to pay, and expected lifestyle changes from full autonomy.',
    tag: 'AV · Autonomy',
  },
  {
    id: 'sp',
    path: '/sp/private-shared',
    icon: <SPIcon />,
    title: 'Stated Preference Experiments',
    desc: 'Four discrete choice experiments: private vs. shared ridehailing, AV adoption modality, in-vehicle activity preferences during AV rides, and mode ranking for social trips.',
    tag: '4 experiments',
  },
  {
    id: 'travel',
    path: '/travel/commute-patterns',
    icon: <TravelIcon />,
    title: 'Current Travel Patterns',
    desc: 'Commute mode and frequency, long-distance travel habits, telework adoption, and delivery service usage across all four cities.',
    tag: 'Commute · Modes',
  },
  {
    id: 'household',
    path: '/household/licensing-ownership',
    icon: <HouseholdIcon />,
    title: 'Household Vehicles & Residential',
    desc: 'Vehicle ownership counts, ADAS feature adoption, driver license status, and residential location preferences relative to transit access.',
    tag: 'Vehicles · Housing',
  },
  {
    id: 'demographics',
    path: '/demographics/individual',
    icon: <DemographicsIcon />,
    title: 'Demographics',
    desc: 'Who answered the survey: individual attributes, household composition, economic and housing characteristics, and geography across the four regions.',
    tag: 'Person · Household',
  },
];

// Respondents per survey region in the full 2019 deployment
// (count of SurveyInstitution in t4_survey_data.csv: ASU 1,052 · GT 1,026 · UT 1,127 · USF 260).
const REGIONS = [
  { city: 'Phoenix', state: 'AZ', university: 'Arizona State University', n: 1052, labelDx: -14, anchor: 'end' as const },
  { city: 'Austin', state: 'TX', university: 'The University of Texas at Austin', n: 1127, labelDx: -14, anchor: 'end' as const },
  { city: 'Atlanta', state: 'GA', university: 'Georgia Tech', n: 1026, labelDx: 14, anchor: 'start' as const },
  { city: 'Tampa', state: 'FL', university: 'University of South Florida', n: 260, labelDx: 14, anchor: 'start' as const },
];
const TOTAL_N = REGIONS.reduce((s, r) => s + r.n, 0);

const SurveyMap: React.FC = () => (
  <svg className="t4-map" viewBox={US_VIEWBOX} role="img"
    aria-label="Map of the four T4 survey regions: Phoenix, Austin, Atlanta and Tampa">
    <path d={US_NATION_PATH} className="t4-map-land" />
    <path d={US_STATE_BORDERS_PATH} className="t4-map-borders" />
    {REGIONS.map((r) => {
      const [x, y] = CITY_POINTS[r.city];
      const radius = 9 + 9 * Math.sqrt(r.n / 1127);
      return (
        <g key={r.city}>
          <circle cx={x} cy={y} r={radius + 7} className="t4-map-halo" />
          <circle cx={x} cy={y} r={radius} className="t4-map-dot" />
          <text x={x + r.labelDx + (r.anchor === 'end' ? -radius : radius)} y={y - 3} textAnchor={r.anchor} className="t4-map-city">
            {r.city}, {r.state}
          </text>
          <text x={x + r.labelDx + (r.anchor === 'end' ? -radius : radius)} y={y + 19} textAnchor={r.anchor} className="t4-map-n">
            {r.n.toLocaleString()} respondents
          </text>
        </g>
      );
    })}
  </svg>
);

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="t4-home">
      {/* Hero — same structure as the CARE homepage */}
      <section className="t4-hero">
        <div className="t4-hero-inner">
          <h1 className="t4-hero-title">T4 Dashboard</h1>
          <p className="t4-hero-subtitle">Transformative Transportation Technologies Survey Dashboard</p>
          <p className="t4-hero-by">– by the TOMNET Transportation Center at Arizona State University</p>
          <button className="t4-btn" onClick={() => navigate('/attitudes/environmental')}>Explore the Survey</button>
        </div>
      </section>

      <div className="t4-home-body">
        <div className="t4-intro">
          <p>
            The T4 Dashboard is an open-source, interactive data visualization and analysis platform that makes
            findings from the TOMNET Transformative Transportation Technologies (T4) Survey widely accessible. With
            data collected in 2019 from {TOTAL_N.toLocaleString()} respondents in the Phoenix, Atlanta, Austin, and
            Tampa metropolitan areas, the dashboard reveals how people use, adapt to, and view emerging transportation
            technologies such as ridehailing, shared mobility, and autonomous vehicles.
          </p>
        </div>

        {/* The data */}
        <div className="t4-data">
          <div className="t4-data-text">
            <h2 className="t4-section-title t4-data-title">T4 Survey Data</h2>
            <p>
              The TOMNET Transformative Transportation Technologies (T4) Survey was conducted in 2019 by researchers
              from four universities: Arizona State University, Georgia Tech, The University of Texas at Austin, and
              the University of South Florida.
            </p>
            <p>
              The survey was administered in four automobile-oriented metropolitan areas and yielded{' '}
              <strong>{TOTAL_N.toLocaleString()} valid responses</strong>. It includes a comprehensive set of 730
              variables on lifestyle attitudes, current travel behavior, residential choice, vehicle ownership,
              ridehailing and shared mobility, autonomous vehicles, stated preference experiments, and demographics.
            </p>
            <Link className="t4-text-link" to="/about#data-source">More about the data and how to download it →</Link>
          </div>
          <div className="t4-data-map">
            <SurveyMap />
          </div>
        </div>

        {/* Survey sections — each card opens that part of the Survey Explorer */}
        <h2 className="t4-section-title">Explore Survey Sections</h2>
        <div className="t4-sections">
          {SECTIONS.map((s) => (
            <button key={s.id} className="t4-section-card" onClick={() => navigate(s.path)}>
              <div className="t4-icon-box t4-icon-box-lg">{s.icon}</div>
              <div className="t4-section-text">
                <div className="t4-section-name">{s.title}</div>
                <div className="t4-section-desc">{s.desc}</div>
                <span className="t4-tag">{s.tag}</span>
              </div>
              <span className="t4-chevron" aria-hidden="true">›</span>
            </button>
          ))}
        </div>
      </div>

      {/* Call to action band */}
      <section className="t4-cta">
        <h2>Explore Public Attitudes Toward Emerging Transportation Technologies</h2>
        <p>Use the T4 Dashboard to see how people in four U.S. metropolitan areas view and use ridehailing, shared mobility, and autonomous vehicles.</p>
        <button className="t4-btn t4-btn-light" onClick={() => navigate('/attitudes/environmental')}>Survey Explorer</button>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Home;
