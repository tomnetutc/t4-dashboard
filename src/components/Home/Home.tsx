import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SiteFooter from '../SiteFooter/SiteFooter';
import { US_VIEWBOX, US_NATION_PATH, US_STATE_BORDERS_PATH, CITY_POINTS } from './usMap';
import './Home.css';

const AttitudesIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6B5CA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a7 7 0 0 1 7 7c0 3-1.8 5.6-4.4 6.8V18h-2v2h2v2h-4v-2h2v-2h-.6C9.2 17.3 5 14.4 5 9a7 7 0 0 1 7-7z"/>
    <circle cx="15" cy="6" r="1" fill="#6B5CA5" stroke="none"/>
  </svg>
);

const HouseholdIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6B5CA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const TravelIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6B5CA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const MobilityIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6B5CA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2"/>
    <line x1="12" y1="18" x2="12.01" y2="18"/>
    <path d="M9 6h6M9 10h6M9 14h4"/>
  </svg>
);

const AVIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6B5CA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <path d="M8 21h8M12 17v4"/>
    <circle cx="8.5" cy="10" r="1.5" fill="#6B5CA5" stroke="none"/>
    <circle cx="15.5" cy="10" r="1.5" fill="#6B5CA5" stroke="none"/>
  </svg>
);

const SPIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6B5CA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
    id: 'household',
    path: '/household/licensing-ownership',
    icon: <HouseholdIcon />,
    title: 'Household Vehicles & Residential',
    desc: 'Vehicle ownership counts, ADAS feature adoption, driver license status, and residential location preferences relative to transit access.',
    tag: 'Vehicles · Housing',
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
];

const RidehailingGoalIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#6B5CA5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/>
    <rect x="9" y="11" width="14" height="10" rx="2"/>
    <circle cx="12" cy="21" r="1" fill="#6B5CA5" stroke="none"/>
    <circle cx="20" cy="21" r="1" fill="#6B5CA5" stroke="none"/>
    <path d="M9 15h2l1-3h5l1 3h2"/>
  </svg>
);

const AVGoalIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#6B5CA5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9"/>
    <circle cx="12" cy="12" r="3"/>
    <line x1="12" y1="3" x2="12" y2="5"/>
    <line x1="12" y1="19" x2="12" y2="21"/>
    <line x1="3" y1="12" x2="5" y2="12"/>
    <line x1="19" y1="12" x2="21" y2="12"/>
    <line x1="5.64" y1="5.64" x2="7.05" y2="7.05"/>
    <line x1="16.95" y1="16.95" x2="18.36" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="16.95" y2="7.05"/>
    <line x1="7.05" y1="16.95" x2="5.64" y2="18.36"/>
  </svg>
);

const SPGoalIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#6B5CA5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18"/>
    <path d="M7 16l4-4 4 4 4-6"/>
    <circle cx="7" cy="16" r="1.2" fill="#6B5CA5" stroke="none"/>
    <circle cx="11" cy="12" r="1.2" fill="#6B5CA5" stroke="none"/>
    <circle cx="15" cy="16" r="1.2" fill="#6B5CA5" stroke="none"/>
    <circle cx="19" cy="10" r="1.2" fill="#6B5CA5" stroke="none"/>
  </svg>
);

const CityGoalIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#6B5CA5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="8" height="15" rx="1"/>
    <rect x="10" y="3" width="8" height="19" rx="1"/>
    <rect x="18" y="10" width="4" height="12" rx="1"/>
    <line x1="4" y1="10" x2="4" y2="10.01"/>
    <line x1="4" y1="13" x2="4" y2="13.01"/>
    <line x1="4" y1="16" x2="4" y2="16.01"/>
    <line x1="13" y1="7" x2="13" y2="7.01"/>
    <line x1="13" y1="11" x2="13" y2="11.01"/>
    <line x1="13" y1="15" x2="13" y2="15.01"/>
  </svg>
);

const GOALS = [
  {
    icon: <RidehailingGoalIcon />,
    title: 'Ridehailing & Shared Mobility',
    body: 'Understand who uses ridehailing services, how often, and what drives adoption or avoidance across demographic groups.',
  },
  {
    icon: <AVGoalIcon />,
    title: 'Autonomous Vehicle Readiness',
    body: 'Gauge public familiarity, safety perceptions, and willingness to adopt AVs across different ownership and usage scenarios.',
  },
  {
    icon: <SPGoalIcon />,
    title: 'Stated Preference Modeling',
    body: 'Elicit trade-off decisions through designed choice experiments to calibrate future demand models for new mobility options.',
  },
  {
    icon: <CityGoalIcon />,
    title: 'Cross-City Comparison',
    body: 'Compare attitudes and behaviors across four geographically and demographically diverse U.S. cities to find regional differences.',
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
          <h1 className="t4-hero-title">T4D</h1>
          <p className="t4-hero-subtitle">Transformative Transportation Technologies Survey Dashboard</p>
          <p className="t4-hero-by">– by the TOMNET Transportation Center at Arizona State University</p>
          <button className="t4-btn" onClick={() => navigate('/attitudes/environmental')}>Explore the Survey</button>
        </div>
      </section>

      <div className="t4-home-body">
        <div className="t4-intro">
          <p>
            The Transformative Transportation Technologies Survey Dashboard (T4D) is an open-source, interactive data
            visualization and analysis platform that makes findings from the TOMNET Transformative Transportation
            Technologies (T4) Survey widely accessible. With data from {TOTAL_N.toLocaleString()} respondents in the
            Phoenix, Atlanta, Austin, and Tampa metropolitan areas, the dashboard reveals how people use, adapt to,
            and view emerging transportation technologies such as ridehailing, shared mobility, and autonomous vehicles.
          </p>
        </div>

        {/* Research objectives */}
        <h2 className="t4-section-title">Research Objectives</h2>
        <div className="t4-goals">
          {GOALS.map((g) => (
            <div key={g.title} className="t4-goal">
              <div className="t4-icon-box">{g.icon}</div>
              <div>
                <div className="t4-goal-title">{g.title}</div>
                <div className="t4-goal-body">{g.body}</div>
              </div>
            </div>
          ))}
        </div>

        {/* The data */}
        <h2 className="t4-section-title">The T4 Survey Data</h2>
        <div className="t4-data">
          <div className="t4-data-text">
            <p>
              The dashboard is built on the TOMNET Transformative Transportation Technologies (T4) Survey, conducted
              in 2019 by four universities of the TOMNET and D-STOP University Transportation Centers: Arizona State
              University, Georgia Tech, The University of Texas at Austin, and the University of South Florida.
            </p>
            <p>
              An identical online survey was administered in four automobile-oriented metropolitan areas, yielding{' '}
              <strong>{TOTAL_N.toLocaleString()} valid responses</strong> and 730 variables on lifestyle attitudes,
              current travel behavior, residential choice, vehicle ownership, ridehailing and shared mobility,
              autonomous vehicles, and stated preference experiments. A pilot survey with 262 responses was carried
              out in Maricopa County, Arizona, in Fall 2018.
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
        <p>Use the T4D Dashboard to see how people in four U.S. metropolitan areas view and use ridehailing, shared mobility, and autonomous vehicles.</p>
        <button className="t4-btn t4-btn-light" onClick={() => navigate('/attitudes/environmental')}>Survey Explorer</button>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Home;
