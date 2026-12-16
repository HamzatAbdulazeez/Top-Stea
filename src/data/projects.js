// ---------------------------------------------------------------------------
// PROJECT PORTFOLIO: the 20 reference projects from the Top-Stea portfolio.
//
//  * type: 'installation' (Chapter 1) or 'fm' (Chapter 2, facility management)
//  * Photos live in src/data/images.js -> PROJECT_IMAGES (main photo) and
//    PROJECT_GALLERY (extra photos). Upload to Cloudinary with the public ID shown
//    there, or paste a full Cloudinary URL.
// ---------------------------------------------------------------------------

export const projectTypes = [
  { key: 'installation', label: 'Installation Projects', short: 'Installation', text: 'MEPF installation across factories, offices, shopping centres, hotels and residential estates.' },
  { key: 'fm', label: 'Facility Management', short: 'Facility Management', text: 'Ongoing maintenance, emergency response and compliance reporting for live facilities.' },
  { key: 'selected', label: 'Selected Projects', short: 'Selected', text: 'More MEPF work from our company profile: residential, hospitality, education, industrial and infrastructure projects.' },
]

export const projectStats = [
  { value: 15, label: 'Installation projects' },
  { value: 5, label: 'Facility management contracts' },
  { value: 24, label: 'Selected projects' },
  { value: 7, label: 'Nigerian states covered' },
]

export const projectStates = ['Lagos', 'Ogun', 'Edo', 'Rivers', 'FCT', 'Kaduna', 'Kano']

export const projectDisciplines = [
  { title: 'Mechanical', text: 'HVAC installation, ductwork, pipe fitting, alignment and mechanical testing by certified technicians and foremen.' },
  { title: 'Electrical', text: 'Cable containment, distribution boards, power installations, earthing, lighting and full electrical testing.' },
  { title: 'Plumbing', text: 'Water supply, drainage, sanitary fitouts, pump connections, pipework fabrication and pressure testing.' },
  { title: 'Fire Protection', text: 'Sprinkler systems, hydrants, firefighting pipework, valve installation, supports and compliance testing.' },
]

export const fmServices = [
  { title: 'Preventive Maintenance', text: 'Scheduled servicing, inspections, filter replacements and performance monitoring across all MEPF systems to prevent failures before they occur.' },
  { title: 'Corrective Maintenance', text: 'Rapid response to breakdowns, faults and equipment failures. Work orders raised, resources deployed and systems restored.' },
  { title: 'Emergency Response', text: '24/7 call-out capability for critical failures including power outages, pipe bursts, HVAC breakdowns and fire system faults.' },
  { title: 'Reporting & Compliance', text: 'Monthly maintenance reports, work order management, spare parts coordination and regulatory compliance support.' },
]

const FULL = 'Full Installation Service'
const LABOUR = 'Labour-Only Supply'

export const projects = [
  // ------------------------------------------------------------ INSTALLATION
  {
    n: 1, slug: 'ikeja-manufacturing-factory', type: 'installation', state: 'Lagos', date: 'June 2024',
    title: 'Industrial Manufacturing Factory', place: 'Ikeja Industrial Estate, Lagos', contract: FULL, sector: 'Industrial',
    overview: 'Top-Stea deployed a full MEPF manpower team at the Ikeja Industrial Estate factory, supporting the installation of mechanical processing equipment, industrial HVAC systems and electrical distribution infrastructure. The engagement covered both labour supply and full installation supervision, with dedicated quality control and progress reporting throughout the project lifecycle.',
    services: [
      'Supply of mechanical technicians and HVAC installers for industrial equipment fitout',
      'Ductwork fabrication and installation across production halls',
      'Electrical cable pulling, distribution board installation and earthing',
      'Plumbing pipework, pump connections and pressure testing',
      'HSE compliance supervision and commissioning assistance',
    ],
  },
  {
    n: 2, slug: 'victoria-island-office-complex', type: 'installation', state: 'Lagos', date: 'July 2024',
    title: 'Commercial Office Complex', place: 'Victoria Island, Lagos', contract: LABOUR, sector: 'Commercial',
    overview: 'This high-specification commercial development on Victoria Island required coordinated MEPF installation across multiple floors. Top-Stea provided skilled electricians and electrical supervisors for complete cable containment and power fitout, alongside mechanical technicians for HVAC systems serving open-plan floors, boardrooms and common areas. Fire protection was installed to code, including sprinkler pipework and hydrant connections.',
    services: [
      'Electrical cable containment, lighting and power installation',
      'HVAC ductwork and fan coil unit installation',
      'Plumbing for washrooms, kitchenettes and drainage',
      'Fire sprinkler and alarm system pipework',
      'Project supervision and quality control reporting',
    ],
  },
  {
    n: 3, slug: 'lekki-residential-apartments', type: 'installation', state: 'Lagos', date: 'August 2024',
    title: 'Residential Apartment Development', place: 'Lekki, Lagos', contract: FULL, sector: 'Residential',
    overview: 'A multi-discipline MEPF installation across a residential apartment development in Lekki, covering every unit, corridor, lobby, stairwell and parking level.',
    groups: [
      { title: 'Mechanical & HVAC', text: 'Installation of split-unit and centralised HVAC systems across residential units, corridors and lobby areas. Pipe fitters deployed for refrigerant pipework, condensate drainage and equipment alignment.' },
      { title: 'Electrical Works', text: 'Complete electrical fitout including cable pulling to individual apartments, distribution boards, lighting circuits and earthing. Electrical supervisors maintained testing records for each floor.' },
      { title: 'Plumbing & Sanitary', text: 'Water supply risers, drainage stacks, sanitary installations per unit and water pump connections to rooftop tanks. Pressure testing conducted on all supply lines prior to handover.' },
      { title: 'Fire Protection', text: 'Sprinkler system installation across all floors, stairwells and parking levels. Hydrant connections, valve assemblies and system commissioning completed in line with NFPA standards.' },
    ],
  },
  {
    n: 4, slug: 'agbara-food-processing-factory', type: 'installation', state: 'Ogun', date: 'September 2024',
    title: 'Food Processing Factory', place: 'Agbara Industrial Estate, Ogun State', contract: FULL, sector: 'Industrial',
    overview: 'Top-Stea provided comprehensive MEPF installation manpower for a large food processing facility. The scope covered hygienic pipework for food-grade water supply, industrial HVAC maintaining strict temperature and humidity control in processing areas, and full electrical infrastructure for production machinery and cold storage. Dedicated HSE supervisors ensured food-safe installation practices, with daily progress reporting to the main contractor.',
    services: [
      'Hygienic-grade pipework and plumbing for food processing lines',
      'Industrial HVAC and cold storage mechanical systems',
      'Electrical supply to production machinery and cold rooms',
      'Drainage and effluent pipework installation',
      'Fire suppression system for processing halls',
      'HSE compliance monitoring and commissioning',
    ],
  },
  {
    n: 5, slug: 'abeokuta-shopping-complex', type: 'installation', state: 'Ogun', date: 'October 2024',
    title: 'Commercial Shopping Complex', place: 'Abeokuta, Ogun State', contract: LABOUR, sector: 'Commercial',
    overview: 'The Abeokuta shopping complex required multi-disciplinary MEPF coordination across retail units, food court areas, loading bays and public amenities. Top-Stea deployed electricians, mechanical technicians and plumbers simultaneously to meet programme milestones. The fire protection installation was delivered to full compliance, covering all anchor tenant spaces and common circulation areas.',
    services: [
      'Central HVAC plant room installation and ductwork distribution',
      'Electrical main switchgear, tenant distribution boards and common area lighting',
      'Plumbing for public washrooms, food court drainage and service areas',
      'Fire detection, sprinkler and hydrant system installation',
      'Generator connection and earthing systems',
    ],
  },
  {
    n: 6, slug: 'benin-pharmaceutical-facility', type: 'installation', state: 'Edo', date: 'November 2024',
    title: 'Pharmaceutical Production Facility', place: 'Benin City, Edo State', contract: FULL, sector: 'Industrial',
    overview: 'Specialist MEPF manpower for a pharmaceutical manufacturing facility, where precision installation and strict compliance with clean-room standards were paramount. All personnel were briefed on pharmaceutical-grade hygiene and installation protocols before mobilisation.',
    groups: [
      { title: 'Mechanical & HVAC', text: 'Clean-room HVAC installation with HEPA filtration, controlled airflow ducting and pharmaceutical-grade pipework for purified water and process utilities.' },
      { title: 'Electrical Systems', text: 'UPS-backed electrical distribution, cleanroom lighting, cable management and earthing across production and laboratory zones.' },
      { title: 'Plumbing & Fire', text: 'Purified water supply pipework, effluent drainage, fire suppression systems and GMP-compliant installation documentation.' },
    ],
  },
  {
    n: 7, slug: 'benin-residential-estate', type: 'installation', state: 'Edo', date: 'December 2024',
    title: 'Residential Estate Development', place: 'Benin City, Edo State', contract: FULL, sector: 'Residential',
    overview: 'This large-scale residential estate required coordinated MEPF infrastructure across detached homes, terraced units and apartment blocks. Top-Stea deployed estate-level infrastructure teams alongside unit-level installation crews, ensuring consistent standards across all property types, including communal electrical substations and water pump houses serving the whole development.',
    services: [
      'Estate-wide electrical infrastructure and street lighting',
      'HVAC installation to individual residential units',
      'Water supply mains, distribution networks and booster pump stations',
      'Drainage and sewer reticulation across all plots',
      'Fire hydrant system for communal areas',
      'Commissioning and final testing documentation',
    ],
  },
  {
    n: 8, slug: 'port-harcourt-warehouse', type: 'installation', state: 'Rivers', date: 'January 2025',
    title: 'Industrial Warehouse & Distribution Centre', place: 'Port Harcourt, Rivers State', contract: null, sector: 'Industrial',
    overview: 'A four-part MEPF delivery for a large industrial warehouse and distribution centre in Port Harcourt, with a dedicated supervisor and HSE officer on site throughout.',
    groups: [
      { title: 'Mechanical Installation', text: 'Industrial ventilation systems, extraction fans and mechanical equipment installation across warehouse bays. Pipe fitters deployed for compressed air reticulation and equipment utility connections.' },
      { title: 'Electrical Distribution', text: 'High-bay lighting, power distribution to loading dock equipment, forklift charging stations, security systems and full earthing and surge protection.' },
      { title: 'Plumbing & Fire', text: 'Amenity block plumbing, fire hydrant mains reticulation, overhead sprinkler installation across all storage zones and pump room fitout.' },
      { title: 'Supervision & HSE', text: 'Dedicated MEPF supervisor and HSE officer deployed throughout. Daily toolbox talks, progress reports and coordination with the principal contractor’s programme team.' },
    ],
  },
  {
    n: 9, slug: 'port-harcourt-office-development', type: 'installation', state: 'Rivers', date: 'February 2025',
    title: 'Commercial Office Development', place: 'Port Harcourt, Rivers State', contract: LABOUR, sector: 'Commercial',
    overview: 'A multi-storey commercial office development required full MEPF coordination across corporate floors, server rooms, conference facilities and parking structures. Top-Stea deployed specialised electricians for the server room UPS and precision air conditioning, alongside general MEPF teams covering all other disciplines. Plumbing included high-rise riser systems and sanitary fitout on each occupied floor.',
    services: [
      'Server room electrical and precision cooling installation',
      'Floor-by-floor HVAC and ductwork distribution',
      'Electrical riser cables, distribution boards and UPS systems',
      'Sanitary and drainage fitout per floor',
      'Addressable fire alarm and sprinkler installation',
    ],
  },
  {
    n: 10, slug: 'abuja-residential-apartment-complex', type: 'installation', state: 'FCT', date: 'March 2025',
    title: 'Residential Apartment Complex', place: 'Abuja, Federal Capital Territory', contract: FULL, sector: 'Residential',
    overview: 'This premium residential apartment complex demanded high-specification MEPF installation aligned with the developer’s luxury finish requirements. Top-Stea provided experienced plumbers, electricians and mechanical technicians to deliver concealed pipework, recessed lighting and discreet HVAC installations, coordinated with interior fit-out contractors to protect finishes and meet programme deadlines.',
    services: [
      'Concealed electrical conduit, cabling and smart home wiring',
      'Cassette-type HVAC installation in living and bedroom areas',
      'Under-slab and in-wall plumbing for bathroom and kitchen fitout',
      'Communal plant room and rooftop equipment installation',
      'Sprinkler and fire alarm system to full compliance',
    ],
  },
  {
    n: 11, slug: 'abuja-hotel-development', type: 'installation', state: 'FCT', date: 'April 2025',
    title: 'Commercial Hotel Development', place: 'Abuja, Federal Capital Territory', contract: null, sector: 'Hospitality',
    overview: 'Top-Stea was engaged for the full MEPF installation scope on a commercial hotel development, supplying skilled manpower across all four MEPF disciplines simultaneously to meet the hotel’s aggressive opening programme.',
    groups: [
      { title: 'HVAC', text: 'Fan coil units, chilled water pipework and ventilation to all guest rooms, function halls and back-of-house areas.' },
      { title: 'Electrical', text: 'Main switchroom, guest room power fitout, emergency lighting and generator automatic changeover systems.' },
      { title: 'Plumbing', text: 'Hot and cold water systems, en-suite bathroom fitout, laundry connections and kitchen plumbing for the hotel restaurant.' },
      { title: 'Fire & Safety', text: 'Wet riser, sprinkler, hydrant and addressable fire alarm installation across all floors including basement parking.' },
    ],
  },
  {
    n: 12, slug: 'kaduna-manufacturing-facility', type: 'installation', state: 'Kaduna', date: 'May 2025',
    title: 'Manufacturing & Processing Facility', place: 'Kaduna State', contract: FULL, sector: 'Industrial',
    overview: 'Top-Stea supported a large manufacturing and processing facility with MEPF manpower across all installation phases. The scope was particularly demanding in the mechanical discipline, with complex utility pipework serving multiple production lines and heavy equipment requiring precise alignment. Electrical works included motor control centres and production line power distribution, with all systems commissioned and tested before plant handover.',
    services: [
      'Mechanical equipment installation and industrial pipework systems',
      'Compressed air and utility pipework reticulation',
      'Industrial electrical distribution, motor starter panels and earthing',
      'Drainage for process effluent and wash-down areas',
      'Fire suppression and detection systems for production zones',
      'HSE supervision and commissioning assistance throughout',
    ],
  },
  {
    n: 13, slug: 'kano-business-complex', type: 'installation', state: 'Kano', date: 'June 2025',
    title: 'Commercial Business Complex', place: 'Kano State', contract: LABOUR, sector: 'Commercial',
    overview: 'A commercial business complex accommodating multiple office tenants and retail units across several floors required coordinated MEPF installation. Top-Stea provided labour and supervision teams for electrical tenant fitouts, centralised HVAC distribution and core-and-shell plumbing and fire protection. Tenant-specific sub-distribution boards were installed and tested to individual occupancy requirements.',
    services: [
      'Centralised HVAC plant and tenant ductwork distribution',
      'Multi-tenant electrical distribution and sub-metering',
      'Core-and-shell plumbing and sanitary fitout',
      'Sprinkler system and fire alarm coverage per floor',
      'Earthing, lightning protection and generator connection',
    ],
  },
  {
    n: 14, slug: 'kano-residential-estate-infrastructure', type: 'installation', state: 'Kano', date: 'July 2025',
    title: 'Residential Estate Infrastructure', place: 'Kano State', contract: null, sector: 'Residential',
    overview: 'Estate-wide MEPF infrastructure for a residential development in Kano, from electrical supply and water reticulation to drainage and communal fire protection.',
    groups: [
      { title: 'Estate Electrical Infrastructure', text: 'HV/LV substation connections, estate-wide underground cable distribution, street lighting and individual plot supply points across the full development.' },
      { title: 'Water Supply & Plumbing', text: 'Water mains reticulation, booster pump stations, overhead tank installations and individual plot plumbing connections including water meters and isolation valves.' },
      { title: 'Drainage & Sanitation', text: 'Gravity sewer and storm drainage networks, inspection chambers, sewage pump stations and connections to the municipal drainage system along all estate roads.' },
      { title: 'Fire & Safety Systems', text: 'Communal fire hydrant network, dry riser connections to apartment blocks and fire suppression provisions for community facilities and the security gatehouse.' },
    ],
  },
  {
    n: 15, slug: 'ogun-factory-expansion', type: 'installation', state: 'Ogun', date: 'August 2025',
    title: 'Industrial Factory Expansion', place: 'Ogun State', contract: FULL, sector: 'Industrial',
    overview: 'Top-Stea was appointed to execute the MEPF scope for a phased factory expansion. The critical challenge was integrating new systems with live, operational plant without disruption. Experienced supervisors planned all tie-in works for shutdown windows, ensuring zero production downtime. The expansion added significant electrical and mechanical capacity, including new motor control centres and extended compressed air networks.',
    services: [
      'Mechanical systems extension to new production bays',
      'Industrial HVAC and ventilation for the expanded factory floor',
      'Electrical distribution extension, MCC panels and new machinery connections',
      'Process pipework, compressed air extensions and drainage',
      'Fire suppression expansion to new storage and production areas',
      'Commissioning, testing and integration with existing plant systems',
    ],
  },

  // ------------------------------------------------------ FACILITY MANAGEMENT
  {
    n: 16, slug: 'lagos-office-building-fm', type: 'fm', state: 'Lagos', date: 'September 2025',
    title: 'Commercial Office Building', place: 'Lagos', contract: 'MEPF Facility Management', sector: 'Commercial',
    overview: 'Ongoing MEPF facility management for a fully occupied commercial office building. The scope includes preventive and corrective maintenance of all mechanical, electrical, plumbing and fire protection systems. HVAC performance monitoring, distribution board inspections and generator maintenance run on a structured monthly schedule, with emergency response available around the clock to protect occupants and assets.',
    services: [
      'Monthly HVAC servicing, filter changes and performance checks',
      'Electrical distribution board inspections and lighting maintenance',
      'Generator load testing and scheduled servicing',
      'Plumbing repairs, drainage clearance and water pump maintenance',
      'Fire system inspections, pump testing and valve maintenance',
      'Monthly reporting and work order management',
    ],
  },
  {
    n: 17, slug: 'abuja-estate-apartments-fm', type: 'fm', state: 'FCT', date: 'November 2025',
    title: 'Residential Estate & Apartment Complex', place: 'Abuja, Federal Capital Territory', contract: 'MEPF Facility Management', sector: 'Residential',
    overview: 'Full MEPF facility management for a residential estate and apartment complex, covering every unit and all communal facilities.',
    groups: [
      { title: 'HVAC & Mechanical', text: 'Scheduled servicing of all split-unit and centralised air conditioning systems. Filter replacement, refrigerant checks, coil cleaning and fault rectification for residential and communal units.' },
      { title: 'Electrical & Generators', text: 'Monthly inspections of estate distribution boards, street lighting maintenance, intercom upkeep and comprehensive generator servicing including load bank testing and fuel management.' },
      { title: 'Plumbing & Water Treatment', text: 'Water pump servicing, overhead tank cleaning, water treatment system maintenance, drainage clearance and sanitary repairs across all units and communal facilities.' },
      { title: 'Fire System Compliance', text: 'Quarterly fire system inspections, sprinkler head checks, hydrant and hose reel testing, fire pump maintenance and full compliance documentation for estate management.' },
    ],
  },
  {
    n: 18, slug: 'ogun-factory-warehouse-fm', type: 'fm', state: 'Ogun', date: 'February 2026',
    title: 'Industrial Factory & Warehouse', place: 'Ogun State', contract: 'MEPF Facility Management', sector: 'Industrial',
    overview: 'Ongoing MEPF maintenance management for an active industrial facility, covering the factory production area and the adjoining warehouse and logistics zone. The programme is designed around production schedules so servicing happens during planned downtime, with emergency response protocols in place for critical HVAC, electrical and fire system failures.',
    services: [
      'Industrial HVAC and ventilation servicing and filter replacement',
      'Electrical panel inspections, motor maintenance and earthing checks',
      'Compressed air system maintenance and leak detection',
      'Drainage and effluent system clearance and pump servicing',
      'Industrial fire suppression inspection, valve testing and compliance reports',
      'Emergency response and spare parts coordination',
    ],
  },
  {
    n: 19, slug: 'port-harcourt-hotel-fm', type: 'fm', state: 'Rivers', date: 'June 2026',
    title: 'Commercial Hotel & Hospitality Facility', place: 'Port Harcourt, Rivers State', contract: 'MEPF Facility Management', sector: 'Hospitality',
    overview: 'Hospitality environments demand the highest standards of MEPF reliability. Top-Stea manages all MEPF systems for this hotel, ensuring guest comfort, safety and regulatory compliance throughout the year.',
    groups: [
      { title: 'HVAC Comfort Management', text: 'Monthly guest room fan coil servicing, centralised chiller maintenance, cooling tower inspection and air handling unit filter programmes.' },
      { title: 'Electrical & Power', text: 'Main switchroom inspections, emergency lighting tests, generator servicing, ballroom lighting maintenance and pool plant electrical upkeep.' },
      { title: 'Plumbing & Hot Water', text: 'Hot water system maintenance, boiler servicing, guest bathroom plumbing repairs, laundry water supply checks and pool water treatment management.' },
      { title: 'Fire & Life Safety', text: 'Monthly fire alarm testing, quarterly sprinkler inspections, wet riser pump checks, kitchen hood suppression servicing and full fire safety compliance reporting.' },
    ],
  },
  {
    n: 20, slug: 'kaduna-mixed-use-complex-fm', type: 'fm', state: 'Kaduna', date: 'October 2026',
    title: 'Mixed-Use Commercial & Residential Complex', place: 'Kaduna State', contract: 'MEPF Facility Management', sector: 'Mixed-use',
    overview: 'The Kaduna mixed-use complex serves commercial tenants on the lower floors and residents in the upper storeys. Top-Stea manages all shared MEPF infrastructure, including centralised plant rooms, common area systems and estate-wide utilities, while also supporting individual tenant and resident requests. Monthly reports go to the building owner and management company covering maintenance activity, compliance status and upcoming planned works.',
    services: [
      'Mechanical and HVAC maintenance for commercial and residential zones',
      'Electrical system inspections and common area lighting management',
      'Generator maintenance and automatic changeover testing',
      'Plumbing repairs, water pump servicing and drainage management',
      'Fire system compliance inspections and monthly compliance reports',
      'Work order management and tenant maintenance request coordination',
    ],
  },

  // ------------------------------------------------------ SELECTED PROJECTS (company profile)
  {
    n: 21, slug: 'la-verticale-project', type: 'selected', place: '', title: 'La Verticale Project', sector: 'Buildings', disciplines: 'MEP',
    overview: 'We carried out Mechanical, Electrical and Plumbing (MEP) installation works, delivering and implementing integrated engineering systems that keep the building running efficiently, reliably and seamlessly.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 22, slug: 'extension-of-palloti-hotel', type: 'selected', place: '', title: 'Extension of Palloti Hotel', sector: 'Hospitality', disciplines: 'MEP',
    overview: 'We completed the installation of integrated mechanical, electrical and plumbing systems for the hotel extension, ensuring efficient, reliable and safe building operations.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 23, slug: 'residential-building', type: 'selected', place: '', title: 'Residential Building', sector: 'Residential', disciplines: 'MEP',
    overview: 'High-quality Mechanical, Electrical and Plumbing (MEP) installation delivered with precision, professionalism and excellence, giving the building efficient and reliable systems.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 24, slug: 'elite-luxury-apartment', type: 'selected', place: '', title: 'Elite Luxury Apartment', sector: 'Residential', disciplines: 'MEP',
    overview: 'Mechanical, Electrical and Plumbing (MEP) systems installation for the Elite Luxury Apartment, delivering efficient, reliable and high-quality building services that support modern residential living standards.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 25, slug: 'kigali-design-warehouse', type: 'selected', place: 'Kigali', title: 'Kigali Design Warehouse', sector: 'Industrial', disciplines: 'MEP design and coordination',
    overview: 'The project involved the complete design and coordination of all mechanical, electrical and plumbing systems, to ensure efficiency, safety and reliability.',
    services: [
      'Design and coordination of mechanical systems',
      'Design and coordination of electrical systems',
      'Design and coordination of plumbing systems',
    ],
  },
  {
    n: 26, slug: 'residential-apartment-building', type: 'selected', place: '', title: 'Residential Apartment Building', sector: 'Residential', disciplines: 'MEP',
    overview: 'We delivered detailed mechanical, electrical and plumbing system installations, ensuring compliance with modern engineering and construction standards while achieving efficient and reliable building operations.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 27, slug: 'panoramic-apartments', type: 'selected', place: '', title: 'Panoramic Apartments', sector: 'Residential', disciplines: 'MEP',
    overview: 'We completed the full installation of the mechanical, electrical and plumbing systems, ensuring optimal performance, seamless system integration and efficient building operations.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 28, slug: 'mixed-use-buildings', type: 'selected', place: '', title: 'Mixed Use Buildings', sector: 'Mixed-use', disciplines: 'MEP',
    overview: 'We delivered fully optimised MEP installation solutions engineered to enhance operational efficiency, system reliability and overall project excellence.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 29, slug: 'bugesera-residential-apartment', type: 'selected', place: 'Bugesera', title: 'Residential Apartment, Bugesera', sector: 'Residential', disciplines: 'MEP',
    overview: 'We delivered professional MEP installation solutions, ensuring the project was efficiently executed, optimised for performance and fully compliant with industry standards.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 30, slug: 'commercial-building-project', type: 'selected', place: '', title: 'Commercial Building Project', sector: 'Commercial', disciplines: 'MEP and certification',
    overview: 'We carried out MEP installation and certification works covering mechanical, electrical and plumbing systems, ensuring safety, operational efficiency and compliance with industry standards.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
      'Certification of the installed systems',
    ],
  },
  {
    n: 31, slug: 'kibeho-tea-factory', type: 'selected', place: 'Kibeho', title: 'Kibeho Tea Factory', sector: 'Industrial', disciplines: 'Electrical',
    overview: 'Our team executed the complete electrical installation works for this facility, ensuring efficient power distribution, system reliability and compliance with engineering standards.',
    services: [
      'Complete electrical installation',
      'Power distribution',
      'Compliance with engineering standards',
    ],
  },
  {
    n: 32, slug: 'isibo-building-project', type: 'selected', place: 'Isibo', title: 'Isibo Building Project', sector: 'Buildings', disciplines: 'MEP',
    overview: 'We delivered professional MEP installation solutions covering mechanical, electrical and plumbing systems, ensuring safety, operational efficiency and compliance with industry standards.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 33, slug: 'soeur-de-la-sainte-famille-de-bordeaux', type: 'selected', place: '', title: 'Soeur de la Sainte Famille de Bordeaux', sector: 'Education', disciplines: 'MEP',
    overview: 'We executed the complete MEP installation works for this multi-storey facility with ample parking areas and a dynamic playground, delivering efficient, reliable building systems for safe, functional and comfortable spaces that support learning and recreation.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 34, slug: 'makuza-jmv-residential-apartment', type: 'selected', place: 'Kigali', title: 'Residential Apartment for Makuza JMV', sector: 'Residential', disciplines: 'MEP',
    overview: 'Our team executed the complete Mechanical, Electrical and Plumbing (MEP) installation works for this residential building, ensuring efficient system integration, reliable performance and quality building services.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 35, slug: 'akwa-ibom-power-system-installation', type: 'selected', place: 'Akwa Ibom, Nigeria', title: 'Power System Installation Works', sector: 'Infrastructure', disciplines: 'LV/MV power systems',
    overview: 'The project involved power system installation works for LV/MV lines in Akwa Ibom.',
    services: [
      'LV power line installation',
      'MV power line installation',
    ],
  },
  {
    n: 36, slug: 'ruhango-rwamagana-multipurpose-buildings', type: 'selected', place: 'Ruhango and Rwamagana', title: 'Ruhango and Rwamagana Multipurpose Buildings', sector: 'Commercial', disciplines: 'MEP',
    overview: 'We delivered comprehensive Mechanical, Electrical and Plumbing (MEP) installation works for two modern commercial buildings, providing energy-efficient, reliable and internationally compliant building systems.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
    ],
  },
  {
    n: 37, slug: 'ircad-hospital-project', type: 'selected', place: '', title: 'IRCAD Hospital Project', sector: 'Healthcare', disciplines: 'IT and CCTV',
    overview: 'IT and CCTV camera installation works for the IRCAD hospital project.',
    services: [
      'IT installation works',
      'CCTV camera installation',
    ],
  },
  {
    n: 38, slug: 'myhill-ecolodge', type: 'selected', place: '', title: 'Myhill Ecolodge', sector: 'Hospitality', disciplines: 'MEP and low-current systems',
    overview: 'We executed comprehensive MEP installation works, ensuring efficient, reliable and fully integrated building services across the lodge.',
    services: [
      'HVAC',
      'Firefighting',
      'Sewage systems and wastewater treatment plant (WWTP)',
      'Electrical systems',
      'CCTV surveillance and internet infrastructure',
      'Low-current systems (data, CCTV and fire alarm)',
      'Plumbing works',
    ],
  },
  {
    n: 39, slug: 'amarembo-touch-down-africa-hotel', type: 'selected', place: '', title: 'Amarembo by Touch Down Africa Hotel', sector: 'Hospitality', disciplines: 'Electrical',
    overview: 'Electrical system supply and installation works for the hotel, covering medium and low current systems.',
    services: [
      'Electrical system supply and installation',
      'Medium current systems',
      'Low current systems',
    ],
  },
  {
    n: 40, slug: 'magerwa-lightning-protection', type: 'selected', place: '', title: 'Magerwa Ltd Project', sector: 'Logistics', disciplines: 'Lightning protection',
    overview: 'Supply and installation of six lightning protection systems for Magerwa Ltd.',
    services: [
      'Supply of lightning protection systems',
      'Installation of six lightning protection systems',
    ],
  },
  {
    n: 41, slug: 'kabeza-apartment', type: 'selected', place: 'Kabeza', title: 'Kabeza Apartment', sector: 'Residential', disciplines: 'MEP and green building',
    overview: 'We delivered comprehensive MEP installation works in line with green building compliance requirements, ensuring energy efficiency, sustainable building performance and adherence to applicable environmental and engineering standards.',
    services: [
      'Mechanical systems installation',
      'Electrical systems installation',
      'Plumbing systems installation',
      'Green building compliance',
    ],
  },
  {
    n: 42, slug: 'gasabo-kinyinya-school', type: 'selected', place: 'Gasabo, Kinyinya Sector', title: 'School Project, Gasabo (Kinyinya Sector)', sector: 'Education', disciplines: 'MEP and low-current systems',
    overview: 'We executed comprehensive MEP installation works for the school project, ensuring safe, efficient and reliable building operations.',
    services: [
      'HVAC installation',
      'Firefighting systems',
      'Sewage systems and wastewater treatment plants (WWTP)',
      'Electrical installations',
      'CCTV surveillance',
      'Internet and low-current infrastructure',
      'Plumbing works',
    ],
  },
  {
    n: 43, slug: 'jali-estate-project', type: 'selected', place: '', title: 'Jali Estate Project', sector: 'Residential', disciplines: 'MEP design',
    overview: 'MEP design for the estate, covering all building services from HVAC and fire fighting to sewage, electrical and low-current systems.',
    services: [
      'HVAC design',
      'Fire fighting design',
      'Sewage systems and WWTP design',
      'Electrical systems design',
      'CCTV camera design',
      'Internet infrastructure design',
    ],
  },
  {
    n: 44, slug: 'tomato-paste-factory', type: 'selected', place: '', title: 'Tomato Paste Factory', sector: 'Industrial', disciplines: 'MEP and low-current systems',
    overview: 'We executed comprehensive MEP installation works, ensuring efficient, safe and reliable building operations across the factory.',
    services: [
      'HVAC installation',
      'Firefighting systems',
      'Sewage systems and wastewater treatment plants (WWTP)',
      'Electrical installations',
      'CCTV surveillance',
      'Internet and low-current infrastructure',
      'Plumbing works',
    ],
  },
]

export const projectNo = (p) => (p.type === 'selected' ? p.sector : `Project ${String(p.n).padStart(2, '0')}`)
// 'Lagos · June 2024' for portfolio projects, the place for selected ones
export const projectMeta = (p) => [p.state || p.place, p.date].filter(Boolean).join(' · ')
export const typeLabel = (p) => (p.type === 'fm' ? 'Facility Management' : p.type === 'selected' ? 'Selected Project' : 'Installation')
export const projectsOfType = (t) => projects.filter((p) => p.type === t)
