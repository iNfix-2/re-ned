// Dedicated pages for the three services in the navbar Products menu, rendered from one template
export const SERVICE_PAGES = {
  isr: {
    title: 'ISR & Aerial Surveillance',
    tagline: 'Persistent eyes over what matters',
    headline: 'Live Intelligence For Security Teams',
    hero: '/assets/gallery/ops-operator-vtol-scenic.jpg',
    intro: 'Persistent aerial monitoring for security operations, critical asset protection, and border and perimeter awareness, with live video delivered straight to your command team.',
    summary: 'Nethawk crews fly day and night intelligence, surveillance and reconnaissance missions using long-endurance fixed-wing VTOL and tactical multirotor platforms fitted with stabilised EO/IR payloads.',
    features: [
      { title: 'Day & Night Coverage', text: 'Gimbal-stabilised EO/IR payloads keep targets in view in low light and at night.' },
      { title: 'Live Feed to Command', text: 'Encrypted video and telemetry streamed to your operations room in real time.' },
      { title: 'Patrol & Overwatch', text: 'Scheduled patrols, event overwatch and rapid tasking when an incident develops.' },
    ],
    panels: [
      { title: 'Border & Perimeter Security', text: 'Wide-area patrols along borders, fences and remote perimeters, flagging movement and intrusion early so ground teams can respond with a clear picture.', image: '/assets/gallery/wa-vtol-gimbal.jpg' },
      { title: 'Critical Asset Protection', text: 'Overwatch of pipelines, power, ports and industrial sites, with repeatable flight routes that make anomalies easy to spot.', image: '/assets/gallery/ops-checkpoint-team.jpg' },
      { title: 'Event & Incident Overwatch', text: 'A live aerial view for security planners during major events, protests or emergencies, relayed to every decision-maker who needs it.', image: '/assets/gallery/ops-matrice-team-overflight.jpg' },
    ],
    deliverables: ['Live EO/IR video to your operations room', 'Geotagged stills and recorded footage', 'Incident and activity reports', 'Mission logs on SKYGRID'],
  },
  mapping: {
    title: 'Long-Range Mapping',
    tagline: 'Large areas. One sortie. Survey-grade data.',
    headline: 'Accurate Maps Of Vast Terrain',
    hero: '/assets/platforms/nsl-drone-capture-5.jpg',
    intro: 'Fixed-wing VTOL survey flights that cover large areas in a single sortie, processed into accurate maps and models for planning and decision-making.',
    summary: 'From mining concessions to new road corridors, our crews plan, fly and process mapping missions end to end, delivering GIS-ready outputs your engineers and planners can use immediately.',
    features: [
      { title: 'Orthomosaics', text: 'High-resolution, georeferenced imagery stitched into a single accurate map.' },
      { title: 'Elevation Models', text: 'Digital surface and terrain models for drainage, earthworks and route design.' },
      { title: 'Survey Accuracy', text: 'Ground control and RTK/PPK workflows for measurement-grade results.' },
    ],
    panels: [
      { title: 'Topographic & Mining Surveys', text: 'Rapid, repeatable surveys of pits, stockpiles and concessions, with volumes and change measured flight to flight.', image: '/assets/gallery/ops-vtol-flight.jpg' },
      { title: 'Infrastructure Planning', text: 'Corridor and site models that let engineers design roads, rail and utilities with an accurate picture of the terrain.', image: '/assets/platforms/nsl-drone-capture-2.jpg' },
      { title: 'Land & Environment', text: 'Land-use, forestry and erosion mapping across wide landscapes, turned into data you can act on.', image: '/assets/gallery/ops-vtol-flight-blue.jpg' },
    ],
    deliverables: ['Orthomosaic maps (GeoTIFF)', 'DSM / DTM elevation models', 'Contours and volume reports', 'GIS-ready shapefiles and point clouds'],
  },
  corridor: {
    title: 'Corridor Inspections',
    tagline: 'Every kilometre, inspected safely',
    headline: 'Inspect Linear Assets Without The Risk',
    hero: '/assets/gallery/ops-vtol-dam-takeoff.jpg',
    intro: 'Linear-asset inspection along pipelines, power lines, roads and rail, spotting faults, encroachment and damage without putting crews at risk.',
    summary: 'Our long-range platforms fly the full length of your network on repeatable routes, so every patrol can be compared with the last and problems are caught before they become outages.',
    features: [
      { title: 'Pipeline & Power-Line Patrols', text: 'Hundreds of kilometres covered per day on pre-planned, repeatable routes.' },
      { title: 'Fault & Leak Detection', text: 'Zoom and thermal payloads that pick out hot spots, leaks and damage.' },
      { title: 'Change Tracking', text: 'Compare patrols over time to catch encroachment and deterioration early.' },
    ],
    panels: [
      { title: 'Oil & Gas Pipelines', text: 'Right-of-way patrols that detect leaks, third-party interference and illegal tapping along remote pipeline routes.', image: '/assets/platforms/ops-live-vtol.jpg' },
      { title: 'Power Transmission', text: 'Tower, conductor and substation inspections with thermal imaging to find faults before they trip the network.', image: '/assets/images/missions/persistent-awareness-substation.webp' },
      { title: 'Roads, Rail & Waterways', text: 'Condition surveys of roads, rail lines, dams and canals, documenting damage and supporting maintenance planning.', image: '/assets/platforms/nsl-drone-capture-7.jpg' },
    ],
    deliverables: ['Defect reports with geotagged imagery', 'Thermal hot-spot surveys', 'Encroachment and change reports', 'Full-route video archive'],
  },
};
