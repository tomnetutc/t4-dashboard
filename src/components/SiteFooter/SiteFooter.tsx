import React from 'react';
import usDotLogo from '../../images/logos/us-dot.png';
import utAustinLogo from '../../images/logos/utaustin.png';
import tbdLogo from '../../images/logos/tbd.png';
import tomnetLogo from '../../images/logos/tomnet.png';
import asuLogo from '../../images/logos/asu.png';
import './SiteFooter.css';

// Same footer layout and sponsor set as the other TBD / TOMNET dashboards (TMD, T3D, CARE).
const SPONSORS = [
  { href: 'https://www.transportation.gov/', src: usDotLogo, alt: 'U.S. Department of Transportation', width: 215 },
  { href: 'https://www.utexas.edu/', src: utAustinLogo, alt: 'The University of Texas at Austin', width: 150 },
  { href: 'https://tbd.ctr.utexas.edu/', src: tbdLogo, alt: 'TBD National Center', width: 185 },
  { href: 'https://tomnet-utc.engineering.asu.edu/', src: tomnetLogo, alt: 'TOMNET Transportation Center', width: 255 },
  { href: 'https://www.asu.edu/', src: asuLogo, alt: 'Arizona State University', width: 175 },
];

const SiteFooter: React.FC = () => (
  <footer className="t4-footer">
    <hr className="t4-footer-rule" />
    <div className="t4-footer-contact">
      <h5>Have Questions or Feedback?</h5>
      <p>
        For any inquiries or feedback, please contact Dr. Irfan Batur at{' '}
        <a href="mailto:ibatur@asu.edu">ibatur@asu.edu</a>
      </p>
    </div>
    <hr className="t4-footer-rule" />
    <h3 className="t4-footer-sponsors-title">Our Sponsors</h3>
    <div className="t4-footer-sponsors">
      {SPONSORS.map((s) => (
        <a key={s.alt} href={s.href} target="_blank" rel="noreferrer">
          <img src={s.src} alt={s.alt} style={{ width: s.width }} />
        </a>
      ))}
    </div>
    <hr className="t4-footer-rule" />
    <span className="t4-footer-copy">&copy; {new Date().getFullYear()} TBD National Center</span>
  </footer>
);

export default SiteFooter;
