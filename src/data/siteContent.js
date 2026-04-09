export const teamPage = {
  eyebrow: 'Research Group',
  title: 'Team',
  intro:
    'Meet the dummy roster behind EPL’s experimental propulsion, energetic materials, diagnostics, and flight systems programs.',
  stats: [
    { label: 'Faculty Leads', value: '02' },
    { label: 'Doctoral Researchers', value: '06' },
    { label: 'Student Engineers', value: '09' },
    { label: 'Shared Test Facilities', value: '04' }
  ],
  leadership: {
    name: 'Faculty Lead 1',
    role: 'Faculty Lead, High-Speed Propulsion Systems',
    bio:
      'Leads the lab’s scramjet combustion, ignition physics, and integrated propulsion demonstrator programs with a focus on hardware-ready experimental research.',
    focus: ['Supersonic combustion', 'Injector design', 'Ground-test instrumentation']
  },
  scholars: [
    {
      name: 'Researcher 1',
      role: 'Doctoral Researcher',
      focus: 'Green monopropellants and catalytic decomposition'
    },
    {
      name: 'Researcher 2',
      role: 'Doctoral Researcher',
      focus: 'Shock-tube diagnostics for ignition delay studies'
    },
    {
      name: 'Researcher 3',
      role: 'Doctoral Researcher',
      focus: 'Hybrid rocket grain regression modeling'
    },
    {
      name: 'Researcher 4',
      role: 'Doctoral Researcher',
      focus: 'Thermal protection materials for combustor liners'
    }
  ],
  students: [
    {
      name: 'Student Engineer 1',
      role: 'MTech Systems Engineer',
      focus: 'DAQ integration and thrust stand automation'
    },
    {
      name: 'Student Engineer 2',
      role: 'BTech Research Intern',
      focus: 'Small-scale injector manufacturing workflows'
    },
    {
      name: 'Student Engineer 3',
      role: 'BTech Research Intern',
      focus: 'Image-based plume characterization'
    },
    {
      name: 'Project Associate 1',
      role: 'Project Associate',
      focus: 'Energetic formulation documentation and testing support'
    },
    {
      name: 'Design Lead 1',
      role: 'BTech Design Lead',
      focus: 'CAD, mounts, and rig packaging for hot-fire campaigns'
    },
    {
      name: 'Analyst 1',
      role: 'Student Analyst',
      focus: 'Post-test data reduction and reporting'
    }
  ],
  domains: [
    'Combustion Science',
    'Energetic Materials',
    'High-Speed Propulsion',
    'Thermal Systems',
    'Ground-Test Instrumentation',
    'Flight Systems Integration'
  ]
};

export const projectsPage = {
  eyebrow: 'Active Portfolio',
  title: 'Projects',
  intro:
    'A dummy slate of propulsion and energetics programs organized the way a research lab showcase would be presented.',
  stats: [
    { label: 'Active Programs', value: '05' },
    { label: 'Prototype Test Rigs', value: '03' },
    { label: 'Industry Collaborations', value: '04' },
    { label: 'Quarterly Reviews', value: '12' }
  ],
  featured: [
    {
      name: 'Project Agnivega',
      category: 'Scramjet',
      status: 'Hot-fire',
      summary: 'Development of a modular supersonic combustor rig for fuel-air mixing and ignition studies.',
      milestones: ['Dual-cavity combustor insert', 'Optical access section', 'Pressure/temperature logging']
    },
    {
      name: 'Project VayuCore',
      category: 'Hybrid Propulsion',
      status: 'Integration',
      summary: 'Bench-scale hybrid propulsion demonstrator for throttling studies and reusable ground testing.',
      milestones: ['Paraffin-based grain casting', 'Injector manifold design', 'Regression calibration tests']
    },
    {
      name: 'Project Tejas Green',
      category: 'Energetics',
      status: 'Characterization',
      summary: 'Evaluation of greener propellant candidates with lower handling risk and higher storability.',
      milestones: ['Catalyst screening', 'Thermal stability mapping', 'Ignition repeatability trials']
    }
  ],
  domains: [
    {
      title: 'Combustion Diagnostics',
      text: 'High-speed imaging, pressure traces, and thermal mapping for fuel-rich and high-enthalpy flow conditions.'
    },
    {
      title: 'Propulsion Architecture',
      text: 'Concept studies for hybrid, ducted, and high-speed propulsion systems spanning rig to subsystem scale.'
    },
    {
      title: 'Materials & Safety',
      text: 'Thermal barrier coatings, energetic compatibility screening, and safe handling protocols for lab operations.'
    },
    {
      title: 'Controls & Data',
      text: 'Closed-loop actuation, sensor fusion, and automated post-processing for repeatable experiments.'
    }
  ],
  pipeline: [
    'Reusable ignition cartridge for high-altitude relight simulations',
    'Compact propellant feed cart with quick-change instrumentation harness',
    'AI-assisted anomaly tagging for hot-fire telemetry review'
  ]
};

export const publicationsPage = {
  eyebrow: 'Knowledge Output',
  title: 'Publications',
  intro:
    'Dummy publications are grouped into journal-style and conference-style outputs, mirroring the reference site’s structure.',
  stats: [
    { label: 'Journal Papers', value: '08' },
    { label: 'Conference Papers', value: '11' },
    { label: 'Technical Notes', value: '05' },
    { label: 'Citation Themes', value: '06' }
  ],
  researchPapers: [
    {
      title: 'Experimental Study of Swirl-Assisted Ignition in a Compact Supersonic Combustor',
      venue: 'Journal of Propulsion Systems',
      year: '2026',
      authors: 'Researcher 1, Researcher 2, Researcher 3',
      blurb: 'Reports dummy ignition-delay and flame-holding trends for staged injection strategies in a modular combustor.',
      tags: ['Combustion', 'Scramjet', 'Diagnostics'],
      doi: '10.0000/epl.2026.001'
    },
    {
      title: 'Catalytic Decomposition Mapping for Shelf-Stable Green Monopropellants',
      venue: 'Energetic Materials Review',
      year: '2025',
      authors: 'Researcher 4, Analyst 1, Faculty Lead 1',
      blurb: 'Benchmarks catalyst-bed temperature rise, residue behavior, and repeat ignition performance using dummy datasets.',
      tags: ['Propellants', 'Catalysis', 'Safety'],
      doi: '10.0000/epl.2025.014'
    },
    {
      title: 'Regression-Rate Characterization of Paraffin-Based Hybrid Rocket Grains Under Pulsed Flow',
      venue: 'International Journal of Aerospace Thermofluids',
      year: '2025',
      authors: 'Researcher 3, Student Engineer 1, Project Associate 1',
      blurb: 'Presents a placeholder test matrix linking injector pulsing frequency with fuel regression and chamber stability.',
      tags: ['Hybrid Rocket', 'Test Rig', 'Modeling'],
      doi: '10.0000/epl.2025.021'
    }
  ],
  conferencePapers: [
    {
      title: 'Low-Cost Optical Diagnostics for Repeated Hot-Fire Campaigns',
      venue: 'National Conference on Aerospace Systems',
      year: '2026',
      authors: 'Design Lead 1, Project Associate 1, Faculty Lead 1',
      blurb: 'Describes a dummy camera-and-filter workflow for plume edge extraction in short-duration tests.',
      tags: ['Instrumentation', 'Optics', 'Data Systems'],
      doi: '10.0000/eplc.2026.003'
    },
    {
      title: 'A Modular Feed System for Rapid Reconfiguration of Laboratory Propulsion Rigs',
      venue: 'Propulsion Integration Workshop',
      year: '2025',
      authors: 'Student Engineer 1, Student Engineer 2, Faculty Lead 1',
      blurb: 'Summarizes a placeholder architecture for quick-swap valves, sensors, and propellant lines across multiple rigs.',
      tags: ['Ground Testing', 'Feeds', 'Integration'],
      doi: '10.0000/eplc.2025.017'
    },
    {
      title: 'Structured Post-Test Telemetry Review Using Event Tags and Fault Buckets',
      venue: 'Symposium on Experimental Aerospace Data',
      year: '2025',
      authors: 'Analyst 1, Design Lead 1, Student Engineer 3',
      blurb: 'Introduces a dummy review taxonomy for organizing transient pressure spikes and off-nominal sensor dropouts.',
      tags: ['Telemetry', 'Analysis', 'Workflow'],
      doi: '10.0000/eplc.2025.028'
    }
  ]
};

export const awardsPage = {
  eyebrow: 'Recognition',
  title: 'Awards',
  intro:
    'This route follows the reference timeline-style structure with placeholder milestones for the Energetics and Propulsion Laboratory.',
  stats: [
    { label: 'Lab Distinctions', value: '07' },
    { label: 'Best Paper Honors', value: '03' },
    { label: 'Student Fellowships', value: '04' },
    { label: 'Years of Program Growth', value: '06' }
  ],
  timeline: [
    {
      year: '2026',
      award: 'Best Experimental Setup Showcase',
      recipient: 'EPL Hot-Fire Team',
      organization: 'National Propulsion Test Forum',
      description: 'Awarded for a dummy modular rig architecture that reduced turnaround time between test campaigns.'
    },
    {
      year: '2025',
      award: 'Young Faculty Research Recognition',
      recipient: 'Faculty Lead 1',
      organization: 'Institute Research Council',
      description: 'Recognized for building cross-disciplinary momentum in combustion and energetic materials research.'
    },
    {
      year: '2025',
      award: 'Best Student Paper',
      recipient: 'Researcher 1',
      organization: 'Indian Symposium on Energetics',
      description: 'Dummy award for a paper on monopropellant catalyst screening and ignition repeatability.'
    },
    {
      year: '2024',
      award: 'Prototype-to-Test Excellence Grant',
      recipient: 'Project VayuCore Team',
      organization: 'Advanced Aerospace Initiative',
      description: 'Supported the transition from design validation to repeated hybrid propulsion rig campaigns.'
    },
    {
      year: '2023',
      award: 'Graduate Research Fellowship',
      recipient: 'Researcher 4',
      organization: 'National Materials Mission',
      description: 'Placeholder fellowship for work on thermal barrier coatings for combustor environments.'
    }
  ]
};

export const coursesPage = {
  eyebrow: 'Teaching & Funding',
  title: 'Courses',
  intro:
    'This route mirrors the reference site’s split between current courses, upcoming offerings, and research grants.',
  stats: [
    { label: 'Current Courses', value: '02' },
    { label: 'Upcoming Courses', value: '02' },
    { label: 'Research Grants', value: '03' },
    { label: 'Lab Modules', value: '06' }
  ],
  currentCourses: [
    {
      code: 'AE5403',
      title: 'Advanced Combustion for Aerospace Systems',
      semester: 'Jan 2026 - Apr 2026',
      instructor: 'Faculty Lead 1',
      description: 'Dummy graduate course on flame dynamics, ignition physics, and combustor diagnostics.'
    },
    {
      code: 'ME5078',
      title: 'Energetic Materials and Propulsion Interfaces',
      semester: 'Jan 2026 - Apr 2026',
      instructor: 'Faculty Lead 2',
      description: 'Covers propellant chemistry, handling protocols, and subsystem integration fundamentals.'
    }
  ],
  upcomingCourses: [
    {
      code: 'AE6121',
      title: 'High-Speed Propulsion Architecture',
      semester: 'Jul 2026 - Nov 2026',
      instructor: 'Faculty Lead 1',
      description: 'Placeholder elective focused on ramjets, scramjets, inlet-combustor coupling, and system trades.'
    },
    {
      code: 'ME4412',
      title: 'Experimental Methods in Thermal Systems',
      semester: 'Jul 2026 - Nov 2026',
      instructor: 'Faculty Lead 3',
      description: 'Introduces sensor selection, uncertainty analysis, and test-rig planning for thermal experiments.'
    }
  ],
  grants: [
    {
      title: 'Reusable Ground-Test Modules for Rapid Propulsion Experimentation',
      type: 'Seed Grant',
      duration: '2025 - 2027',
      institution: 'Institute Placeholder',
      description: 'Placeholder grant for scalable rig hardware, quick-change instrumentation, and safe test procedures.'
    },
    {
      title: 'Green Propellant Decomposition and Stability Mapping',
      type: 'Early Career Research Grant',
      duration: '2026 - 2028',
      institution: 'National Science Funding Board',
      description: 'Dummy funding for catalyst screening, residue behavior analysis, and ignition repeatability studies.'
    },
    {
      title: 'Integrated Diagnostics for Short-Duration Combustion Events',
      type: 'Collaborative Equipment Grant',
      duration: '2026 - 2027',
      institution: 'Aerospace Instrumentation Mission',
      description: 'Supports high-speed optical capture, synchronized telemetry, and data archival workflows.'
    }
  ]
};

export const joinUsPage = {
  eyebrow: 'Opportunities',
  title: 'Join Us',
  intro:
    'Built in the same spirit as the reference site’s recruitment page, this route advertises placeholder openings and lab contact information.',
  stats: [
    { label: 'Open Roles', value: '03' },
    { label: 'Internship Tracks', value: '02' },
    { label: 'Collaboration Modes', value: '04' },
    { label: 'Review Window', value: '30d' }
  ],
  positions: [
    {
      title: 'Research Intern - Combustion Diagnostics',
      type: 'Internship',
      description: 'Short-term dummy role supporting image analysis, sensor calibration, and test-day data capture.',
      requirements: ['Undergraduate or MTech student', 'Comfort with Python or MATLAB', 'Basic thermal sciences background']
    },
    {
      title: 'Doctoral Opening - Green Propellant Systems',
      type: 'PhD Position',
      description: 'Placeholder role for candidates interested in energetic formulations, decomposition kinetics, and catalyst design.',
      requirements: ['Strong fundamentals in propulsion or chemical engineering', 'Prior experimental lab exposure', 'Interest in long-form research']
    },
    {
      title: 'Project Associate - Test Rig Integration',
      type: 'Contract',
      description: 'Dummy systems role focused on hardware assembly, documentation, vendor coordination, and rig readiness.',
      requirements: ['Mechanical design experience', 'Documentation discipline', 'Hands-on prototyping skills']
    }
  ],
  process: [
    'Share a concise resume and statement of interest tailored to one problem area.',
    'Shortlisted applicants receive a technical discussion focused on fundamentals and lab fit.',
    'Selected candidates begin with a scoped dummy project and structured onboarding plan.'
  ],
  contact: {
    name: 'Faculty Lead 1',
    office: ['Academic Block C - 604', 'Department Placeholder', 'Institute Placeholder, City Placeholder 500000'],
    email: 'epl-office@iith.example',
    website: 'www.epl-iith.example',
    hours: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 2:00 PM', 'Sunday: Closed']
  }
};
