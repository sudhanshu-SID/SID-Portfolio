import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Files } from 'lucide-react';
import { motion, useInView, useReducedMotion, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { allProjects } from '../projects';
import './Projects.css';

function ProjectPreview({ project, active }) {
  const preview = useRef(null);
  const visible = useInView(preview);
  const reducedMotion = useReducedMotion();
  const [image, setImage] = useState(project.thumbnail);

  if (!image) return null;

  return (
    <span ref={preview} className="project-thumbnail">
      <img
        src={image}
        alt=""
        loading="lazy"
        draggable="false"
        onError={() => setImage(image === project.image ? null : project.image)}
      />
      {active && visible && project.video && !reducedMotion && (
        <video src={project.video} poster={image} autoPlay muted loop playsInline />
      )}
    </span>
  );
}

function ProjectFolder({ project, index, selected, onSelect, loadPreview }) {
  const touch = useRef(false);
  const active = selected === index;

  return (
    <Link
      to={`/projects#project-${project.id}`}
      className="project-file"
      style={{ '--index': index }}
      data-position={active ? 'open' : 'closed'}
      aria-label={`Open ${project.title}, ${project.category}, ${project.year}`}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onSelect(index);
      }}
      onPointerDown={(event) => { touch.current = event.pointerType !== 'mouse'; }}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible')) onSelect(index);
      }}
      onClick={(event) => {
        // A first tap pulls the file out. Keyboard and mouse links open directly.
        if (event.detail && touch.current && !active) {
          event.preventDefault();
          onSelect(index);
        }
      }}
    >
      <span className="project-tab">
        <span className="project-number">{project.id}</span>
        {project.tabTitle ?? project.title}
        <ArrowUpRight aria-hidden="true" size={16} />
      </span>
      <span className="project-sheet">
        <span className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </span>
        <span className="project-extract" aria-hidden="true">
          {(loadPreview || active) && <ProjectPreview project={project} active={active} />}
          <span>
            <strong>{project.tagline}</strong>
            <span className="project-open">Open project <ArrowUpRight size={16} /></span>
          </span>
        </span>
      </span>
    </Link>
  );
}

function ArchiveFront({ current, onClose }) {
  return (
    <div className="archive-front" onPointerEnter={onClose}>
      <div className="archive-label" aria-live="polite" aria-atomic="true">
        <div className="archive-label-top">
          <Files size={17} aria-hidden="true" />
          <span>{current ? `File ${current.id}` : `${allProjects.length} projects`}</span>
          <span>{current?.year ?? '2025 — 2026'}</span>
        </div>
        <strong>{current?.title ?? 'Project archive'}</strong>
        {current ? (
          <span>{current.tech.join(' · ')}</span>
        ) : (
          <span className="archive-hint">
            <span>Hover over a folder to preview. Click to open.</span>
            <span>Tap a folder to preview. Tap again to open.</span>
          </span>
        )}
      </div>
      <div className="archive-signature" aria-hidden="true">
        <div className="archive-barcode" />
        <span>SID<span>.</span></span>
      </div>
    </div>
  );
}

const tilt = { stiffness: 165, damping: 24, mass: 0.8, restDelta: 0.001 };

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const archive = useRef(null);
  const nearArchive = useInView(archive, { margin: '600px 0px', once: true });
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(0, tilt);
  const rotateY = useSpring(0, tilt);

  function followPointer(event) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(-y * 2.4);
    rotateY.set(x * 3.6);
  }

  useEffect(() => {
    if (window.location.hash === '#projects') {
      document.getElementById('projects')?.scrollIntoView();
    }
  }, []);

  return (
    <section id="projects" className="project-section" aria-labelledby="projects-title">
      <h2 id="projects-title">Featured <span>Projects</span></h2>
      <motion.div
        ref={archive}
        className="project-archive"
        style={{
          '--count': allProjects.length,
          transformPerspective: 1400,
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
        }}
        onPointerMove={followPointer}
        onPointerLeave={(event) => {
          if (event.pointerType !== 'mouse') return;
          rotateX.set(0);
          rotateY.set(0);
          setSelected(null);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setSelected(null);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setSelected(null);
        }}
      >
        <div className="archive-back" aria-hidden="true" />
        {allProjects.map((project, index) => (
          <ProjectFolder
            key={project.id}
            project={project}
            index={index}
            selected={selected}
            onSelect={setSelected}
            loadPreview={nearArchive}
          />
        ))}
        <ArchiveFront current={allProjects[selected]} onClose={() => setSelected(null)} />
        <Link to="/projects" className="archive-all">
          View all projects <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </motion.div>
    </section>
  );
}
