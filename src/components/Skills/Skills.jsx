// import { useEffect, useRef } from 'react';
// import { usePortfolio } from '../../hooks/usePortfolio';
// import { WAVE_PATHS } from '../../utils/constants';
// import './Skills.css';

// export function Skills() {
//   const { data, loading } = usePortfolio();
//   const skillCardRefs = useRef([]);
//   const lineRefs      = useRef([]);

//   // GSAP sine.inOut stagger float animation → rAF equivalent
//   useEffect(() => {
//     const cards = skillCardRefs.current.filter(Boolean);
//     cards.forEach((card, i) => {
//       let startTs = null;
//       const delay = i * 200, duration = 2000, amplitude = 15;
//       function tick(ts) {
//         if (!startTs) startTs = ts - delay;
//         const elapsed = (ts - startTs) % (duration * 2);
//         const t = elapsed < duration ? elapsed / duration : 1 - (elapsed - duration) / duration;
//         const eased = -(Math.cos(Math.PI * t) - 1) / 2;
//         card.style.transform = `translateX(${eased * amplitude}px)`;
//         card._raf = requestAnimationFrame(tick);
//       }
//       card._raf = requestAnimationFrame(tick);
//     });
//     return () => cards.forEach(c => cancelAnimationFrame(c._raf));
//   }, [data]);

//   // GSAP strokeDashoffset power1.inOut → rAF equivalent
//   useEffect(() => {
//     const els = lineRefs.current.filter(Boolean);
//     els.forEach((el, i) => {
//       const len = el.getTotalLength();
//       el.style.strokeDasharray  = len;
//       el.style.strokeDashoffset = len;
//       const delay = i * 300, duration = 3000;
//       let startTs = null;
//       function tick(ts) {
//         if (!startTs) startTs = ts - delay;
//         const elapsed = (ts - startTs) % (duration * 2);
//         const t = elapsed < duration ? elapsed / duration : 1 - (elapsed - duration) / duration;
//         const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
//         el.style.strokeDashoffset = len * (1 - eased);
//         el._raf = requestAnimationFrame(tick);
//       }
//       el._raf = requestAnimationFrame(tick);
//     });
//     return () => els.forEach(e => cancelAnimationFrame(e._raf));
//   }, []);

//   return (
//     <section className="about-section">
//       <div className="row">
//         <div className="col-md-8">
//           <div className="profile-headline">
//             <h2>passionate about <span className="difrence">turning ideas</span> into products.</h2>
//           </div>
//         </div>
//         <div className="col-md-4">
//           <div className="lines-container">
//             <svg viewBox="0 0 800 800">
//               {WAVE_PATHS.map((path, i) => (
//                 <path key={i} ref={el => lineRefs.current[i] = el}
//                   d={path.d} stroke={path.color} strokeWidth="3" fill="none" />
//               ))}
//             </svg>
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         <div className="col-md-5"></div>
//         <div className="col-md-7">
//           <div className="about-me">
//             <p>
//               {/* I'm a passionate Java and Full Stack Developer with a strong foundation in software development, web technologies, 
//               databases, and problem-solving. With experience in Java, React, Node.js, MongoDB, SQL, JavaFX, and C++, I enjoy 
//               building scalable applications and creating innovative solutions that solve real-world challenges. */}

//               I'm a passionate Java and Full Stack Developer with a strong foundation in software development, 
//               web technologies,databases, and problem-solving. I enjoy building applications and 
//               creating innovative solutions that solve real-world challenges.
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         <div className="col-md-12">
//           <div className="skilss-heading">
//             <h3> Here are some tools &amp; technologies I've been using. </h3>
//           </div>
//         </div>
//       </div>

//       <div className="row">
//         <div className="col-md-12">
//           <div className="skilss">
//             <ul>
//               {!loading && data?.skills.map((s, i) => (
//                 <li key={s.id}>
//                   <div ref={el => skillCardRefs.current[i] = el} className="skill-card">
//                     <span className="icon"><img src={s.img} alt={s.alt} /></span>
//                     {s.skil}
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useEffect, useRef } from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import {WAVE_PATHS, SKILL_GROUPS, PERSONAL, EDUCATION_DATA} from '../../utils/constants';
import './Skills.css';

export function Skills() {
  const { data, loading } = usePortfolio();
  const skillCardRefs = useRef([]);
  const lineRefs      = useRef([]);

  // GSAP sine.inOut stagger float → rAF
  useEffect(() => {
    const cards = skillCardRefs.current.filter(Boolean);
    cards.forEach((card, i) => {
      let startTs = null;
      const delay = i * 200, duration = 2000, amplitude = 15;
      function tick(ts) {
        if (!startTs) startTs = ts - delay;
        const elapsed = (ts - startTs) % (duration * 2);
        const t = elapsed < duration ? elapsed / duration : 1 - (elapsed - duration) / duration;
        const eased = -(Math.cos(Math.PI * t) - 1) / 2;
        card.style.transform = `translateX(${eased * amplitude}px)`;
        card._raf = requestAnimationFrame(tick);
      }
      card._raf = requestAnimationFrame(tick);
    });
    return () => cards.forEach(c => cancelAnimationFrame(c._raf));
  }, [data]);

  // GSAP strokeDashoffset → rAF
  useEffect(() => {
    const els = lineRefs.current.filter(Boolean);
    els.forEach((el, i) => {
      const len = el.getTotalLength();
      el.style.strokeDasharray  = len;
      el.style.strokeDashoffset = len;
      const delay = i * 300, duration = 3000;
      let startTs = null;
      function tick(ts) {
        if (!startTs) startTs = ts - delay;
        const elapsed = (ts - startTs) % (duration * 2);
        const t = elapsed < duration ? elapsed / duration : 1 - (elapsed - duration) / duration;
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        el.style.strokeDashoffset = len * (1 - eased);
        el._raf = requestAnimationFrame(tick);
      }
      el._raf = requestAnimationFrame(tick);
    });
    return () => els.forEach(e => cancelAnimationFrame(e._raf));
  }, []);

  // flatten all skills for animated cards
  const allSkills = data?.skills ?? Object.values(SKILL_GROUPS).flat().map((s, i) => ({
    id: i, skil: s, img: '', alt: s,
  }));

  let cardIdx = 0;

  return (
    <section className="about-section experience-section">

      {/* Heading + wave animation */}
      <div className="row">
        <div className="col-md-8">
          <div className="profile-headline">
            <h2>passionate about <span className="difrence">turning ideas</span> into products.</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="lines-container">
            <svg viewBox="0 0 800 800">
              {WAVE_PATHS.map((path, i) => (
                <path key={i} ref={el => lineRefs.current[i] = el}
                  d={path.d} stroke={path.color} strokeWidth="3" fill="none" />
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="row">
        <div className="col-md-5"></div>
        <div className="col-md-7">
          <div className="about-me">
            <p>{PERSONAL.summary}</p>
          </div>
        </div>
      </div>

      {/* Skills grouped by category */}
      {Object.entries(SKILL_GROUPS).map(([category, skills]) => (
        <div key={category}>
          <div className="row">
            <div className="col-md-12">
              <div className="skilss-heading">
                <h3>{category}</h3>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="skilss">
                <ul>
                  {skills.map((skill) => {
                    const idx = cardIdx++;
                    // try to find from fetched data
                    const matched = data?.skills?.find(s =>
                      s.skil.toLowerCase().replace(/[.\s]/g,'') ===
                      skill.toLowerCase().replace(/[.\s]/g,'')
                    );
                    return (
                      <li key={skill}>
                        <div ref={el => skillCardRefs.current[idx] = el} className="skill-card">
                          {matched?.img && (
                            <span className="icon">
                              <img src={matched.img} alt={matched.alt || skill} />
                            </span>
                          )}
                          {skill}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
      {/* Education sub-section */}
      <div className="row">
        <div className="col-md-12">
          <h2 className="common-heading education-title" style={{marginTop: "60px", marginLeft: "0", marginBottom: "50px"}}>Education</h2>
        </div>
      </div>
      {EDUCATION_DATA.map(edu => (
        <div key={edu.id} className="row">
          <div className="col-md-4">
            <div className="company-logo" style={{ marginTop: '40px' }}>
              <p style={{ color: '#595a71', fontSize: '14px' }}>{edu.location}</p>
              <p style={{ color: '#eb4a4a', fontSize: '14px' }}>{edu.period}</p>
            </div>
          </div>
          <div className="col-md-8">
            <div className="exp-box">
              <article className="company-details">
                <h3 style={{ marginBottom: '8px' }}>
                  <span className="post">{edu.degree}</span>
                </h3>
                <p className="detail-text" style={{ marginBottom: '4px' }}>
                  {edu.institution}
                </p>
                <p className="detail-text" style={{ fontSize: '14px' }}>
                  {edu.affiliation} &nbsp;·&nbsp;
                  <strong style={{ color: '#45e551' }}>{edu.score}</strong>
                </p>
              </article>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}