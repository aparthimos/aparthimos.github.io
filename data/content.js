/* =====================================================================
   SITE CONTENT
   ---------------------------------------------------------------------
   Everything on the site comes from this one file. To add or change
   something, edit the lists below and push. No HTML editing needed.

   - Images live in /images. Use the file name exactly (case matters on
     GitHub Pages: "IMG_0983.JPG" is not "IMG_0983.jpg").
   - Order matters: items appear in the order you list them, except
     experience, which is sorted newest first automatically.
   - Text fields accept plain text. Keep summaries to 1–2 sentences.
   ===================================================================== */

window.SITE = {

  /* ---------- Basics ---------- */
  profile: {
    name: "Alexander Parthimos",
    firstName: "Alexander",
    lastName: "Parthimos",
    roles: ["Mechanical Engineer", "Designer", "Builder"],
    tagline:
      "Mechanical Engineering co-op student at Concordia University. I design, analyse and build vehicle systems, from steering and drivetrains to the electronics that measure them.",
    location: "Montréal, Québec",
    email: "alexander.parthimos@gmail.com",
    linkedin: "https://linkedin.com/in/alexanderparthimos",
    instagram: "", // add your Instagram URL here to show the link
    resume: "",    // e.g. "files/Alexander_Parthimos_Resume.pdf" to show a Résumé button
    // Full-screen photo behind your name on the home page
    heroImage: "images/baja5.jpg"
  },

  /* ---------- Numbers shown under the hero ---------- */
  stats: [
    { value: "5+", label: "Years designing" },
    { value: "20+", label: "Projects built" },
    { value: "2×", label: "SAE membership growth" },
    { value: "3", label: "SAE teams supported" }
  ],

  /* ---------- Key accomplishments: the home page scroll story ----------
     Each entry is one "chapter". As you scroll, the picture on the left
     swaps to that chapter's image.
     image:   optional; without one the chapter shows a plain panel
     project: optional id from the projects list below; adds a "See project" link */
  highlights: [
    {
      title: "Doubled Concordia SAE",
      image: "images/SAElogo.jpg",
      fit: "contain", // shows the whole image (good for logos)
      text: "As President, incorporated the chapter as an independent non-profit, doubled membership and grew funding for the Formula, Baja and Aerodesign teams.",
      tag: "Leadership"
    },
    {
      title: "Steering system redesign",
      image: "images/ST6.jpg",
      text: "Ground-up redesign that removed weld-induced warping, cut part count and saved 2 lb, validated with ANSYS FEA and fatigue analysis.",
      tag: "Baja SAE",
      project: "steering"
    },
    {
      title: "Custom data acquisition",
      image: "images/DAQ3.jpg",
      text: "Built the team's own logger and wireless strain-gauge system to measure real driveshaft loads at competition and feed them back into design.",
      tag: "Electronics",
      project: "daq"
    },
    {
      title: "Baja Technical Director",
      image: "images/Bajamain.jpg",
      text: "Reviewing every subsystem design, drawing and proposal, and integrating them into the team's next vehicle.",
      tag: "Baja SAE"
    },
    {
      title: "Aerospace industry co-op",
      text: "NPI Buyer at Pratt & Whitney Canada, taking new parts from engineering through vendor sourcing and contracts.",
      tag: "Industry"
    },
    {
      title: "Design Engineer, t0.technology",
      text: "Design engineering and cryostat work on precision microwave control and readout electronics for superconducting sensors, qubits and radio astronomy.",
      tag: "Industry"
    }
  ],

  /* ---------- Projects ----------
     id:        short unique name, used for links (#project/steering)
     featured:  true pins it to the top of the grid with a larger card
     category:  used by the filter buttons (Baja SAE, Electronics, Simulation, Personal)
     cover:     thumbnail image; gallery: images shown in the detail view
     bright:    true brightens dark CFD/FEA renders */
  projects: [
    {
      id: "steering",
      featured: true,
      title: "Steering System Redesign",
      category: "Baja SAE",
      type: "Mechanical Design · FEA",
      summary: "Complete redesign eliminating weld-induced warping, cutting weight and reducing part count.",
      description: "A ground-up redesign eliminating the welded assemblies that introduced warping and alignment issues. Bolted interfaces replace all welded joints for better control and concentricity within the rack housing.",
      bullets: [
        "Removed the central tab, replaced by secondary tubing to improve rigidity while reducing welded components and weight.",
        "2 lb overall weight reduction.",
        "Fewer parts and simpler manufacturing, lowering assembly time.",
        "ANSYS structural FEA at peak cornering loads, plus fatigue analysis to estimate lifetime."
      ],
      tags: ["SolidWorks", "ANSYS", "Machining"],
      cover: "images/Steering1.png",
      gallery: ["images/ST6.jpg", "images/ST3.jpg", "images/ST4.jpg"]
    },
    {
      id: "daq",
      featured: true,
      title: "Custom DAQ System",
      category: "Electronics",
      type: "Embedded Systems · Data Acquisition",
      summary: "Fully custom data logger reading CAN, SMBus and analog sensors on the Baja vehicle.",
      description: "A data acquisition system for the Baja SAE vehicle. It captures real-world loading data used to validate FEA, closing the loop between simulation and physical testing.",
      bullets: [
        "Supports potentiometers, hall-effect sensors, thermocouples, pressure transducers and IMUs.",
        "Logs up to 16 sensors at once, with CAN linking the front and rear boards.",
        "ESP32-based wireless streaming over WiFi to a remote logging laptop.",
        "Custom PCB enclosure designed for an IP65 rating."
      ],
      tags: ["ESP32", "CAN Bus", "PCB Design", "C++", "FreeRTOS"],
      cover: "images/DAQ2.png",
      gallery: ["images/Braking.gif", "images/DAQ3.jpg", "images/DAQ1.png"]
    },
    {
      id: "strain",
      featured: true,
      title: "Strain Gauge System",
      category: "Electronics",
      type: "Instrumentation · Structural Testing",
      summary: "Wireless driveshaft load measurement during competition, cross-validated with keys designed to shear at the measured peaks.",
      description: "A wireless strain measurement system that characterises driveshaft loading under real Baja competition conditions. Results informed gearbox design and were cross-validated against destructive test data.",
      bullets: [
        "Quarter-bridge configuration with a precision op-amp completing the Wheatstone bridge.",
        "ESP32 wireless transmission avoids slip rings on rotating shafts.",
        "Measured nominal operating torque to set gearbox design inputs."
      ],
      tags: ["Strain Gauges", "Wheatstone Bridge", "ESP32", "Data Analysis"],
      cover: "images/SG1.jpg",
      gallery: ["images/Jump.gif", "images/SG2.jpg", "images/SG3.jpg"]
    },
    {
      id: "dog-clutch",
      title: "Dog Clutch System",
      category: "Baja SAE",
      type: "Drivetrain Design",
      summary: "Disengages 4WD so the car can oversteer through tight maneuverability courses.",
      description: "Designed to improve performance in the maneuverability event by letting the vehicle oversteer more easily around sharp corners.",
      bullets: [
        "3-tooth ramped design for easy manufacturing and reliable engagement.",
        "Simple to replace; the default position keeps the clutch engaged if the cable fails.",
        "Modelled in SolidWorks and fully machinable in-house on a 3-axis mill and lathe."
      ],
      tags: ["SolidWorks", "Machining", "Drivetrain"],
      cover: "images/Untitled Project (9).png",
      gallery: ["images/Clutch.png", "images/shifter2.jpg", "images/fork.jpg"]
    },
    {
      id: "cvt-cfd",
      title: "CVT Case Thermal Analysis",
      category: "Simulation",
      type: "ANSYS Fluent · CFD",
      summary: "Conjugate heat transfer study of the CVT sheaves with a 120 CFM puller fan.",
      description: "Conjugate heat transfer simulation of the CVT enclosure in ANSYS Fluent. It maps temperatures across the primary and secondary sheaves, finds hot spots and validates the cooling strategy before physical testing.",
      bullets: [
        "Couples fluid flow and solid conduction across the sheave geometry.",
        "120 CFM puller fan modelled as a fan boundary condition with a realistic pressure-flow curve.",
        "Steady-state and transient runs capture thermal soak under sustained competition loading.",
        "Results validated the duct geometry and confirmed safe belt operating temperatures."
      ],
      tags: ["ANSYS Fluent", "CFD", "Thermal"],
      cover: "images/340cfm-fullbody.png",
      bright: true,
      gallery: ["images/airflow map - 340cfm.png", "images/340cfm.png", "images/120cfm.png"]
    },
    {
      id: "front-diff",
      title: "Front Differential FEA",
      category: "Simulation",
      type: "ANSYS Static Structural",
      summary: "Housing deflection and stress at peak operating torque, using loads measured by the strain gauge system.",
      description: "Static structural FEA of the front differential housing in ANSYS Mechanical. Loads come from peak operating torque measured with the strain gauge system, and the results validate wall thickness, bearing bosses and bolt pattern.",
      bullets: [
        "Safety factor of 15 with deflection well under the limit, showing clear room to lighten the design.",
        "Maximum case deflection checked to keep gear mesh alignment under load.",
        "Von Mises contours used to find stress concentrations and guide local geometry changes."
      ],
      tags: ["ANSYS", "FEA", "Structural"],
      cover: "images/TDFD.jpg",
      bright: true,
      gallery: ["images/FD.jpg", "images/SFDF.jpg", "images/SFD.jpg"]
    },
    {
      id: "gearbox",
      title: "2-Speed Helical Gearbox",
      category: "Personal",
      type: "ML-Assisted Design",
      summary: "A 2-speed helical gearbox whose gear geometry is optimised by an ML model for minimum mass and maximum life.",
      description: "A 2-speed helical gearbox where gear geometry is optimised by an ML model trained on pinion performance data, combining classical gear design with a data-driven approach.",
      bullets: [
        "Helical gears chosen for lower noise and higher load capacity than spur gears.",
        "Python model predicts tooth root bending stress and contact fatigue life.",
        "Automated loop iterates pressure angle, helix angle and module for minimum mass.",
        "Full assembly in SolidWorks, with a housing designed for FDM prototyping."
      ],
      tags: ["SolidWorks", "Machine Learning", "Python"],
      cover: "images/GBp1.jpg",
      gallery: ["images/GB3.jpg", "images/R2.jpg", "images/GB4.jpg"]
    },
    {
      id: "wave-drive",
      title: "Wave Strain Drive",
      category: "Personal",
      type: "3D Printing · Gear Design",
      summary: "Fully 3D-printable 20:1 harmonic drive that prints without supports.",
      description: "A fully 3D-printable harmonic drive with a 20:1 reduction, testing how far FDM tolerances can be pushed to match a precision-machined harmonic drive.",
      bullets: [
        "20:1 reduction from the wave generator, flex spline and circular spline.",
        "Every part prints on a standard FDM printer with no supports.",
        "Universal motor adapter plate fits any motor within the torque envelope.",
        "Tooth profile tuned in SolidWorks for printed tolerance stack-up."
      ],
      tags: ["3D Printing", "SolidWorks", "Gear Design"],
      cover: "images/WVD1.gif",
      gallery: ["images/WVD1.gif", "images/WVD2.png", "images/WVD3.png"]
    },
    {
      id: "rc-car",
      title: "RC Car",
      category: "Personal",
      type: "Vehicle Design · Electronics",
      summary: "Custom suspension, drivetrain and power electronics in a 3D-printed chassis.",
      description: "A fully custom RC car designed for 3D printing. Every part was modelled in Fusion 360 and printed in-house, aiming for sharp handling and simple, replaceable parts.",
      bullets: [
        "Custom suspension tuned for low body roll and responsive steering.",
        "12 V 800 RPM motor with a 2:1 gear stage driving the wheels.",
        "3S battery pack with removable 21700 cells.",
        "On-board 12 V / 5 V / 3.3 V regulation powering the ESP32, servo and drive motor."
      ],
      tags: ["Fusion 360", "3D Printing", "Electronics"],
      cover: "images/RCCAR1.jpg",
      gallery: ["images/RACCAR7.jpg", "images/RCCAR2.jpg", "images/RCCAR3.png"]
    },
    {
      id: "print-art",
      title: "3D Printed Art & Designs",
      category: "Personal",
      type: "3D Printing · Art",
      summary: "Pandora's Box, Infinity Blade, a painter's palette and more, designed from scratch for FDM.",
      description: "A growing collection of art pieces and functional tools designed from scratch and printed on FDM printers, exploring desktop 3D printing as a creative medium.",
      bullets: [
        "Pandora's Box: puzzle box with a hidden latch mechanism and engraved detail.",
        "Infinity Blade: multi-part prop with internal wire routing for LEDs.",
        "Painter's Palette: functional palette with an integrated brush holder, printed in PETG."
      ],
      tags: ["SolidWorks", "Fusion 360", "FDM"],
      cover: "images/IB1.png",
      gallery: ["images/PP1.png", "images/PB1.png", "images/IB1.png"]
    }
  ],

  /* ---------- Smaller Baja contributions (compact list) ---------- */
  bajaWork: [
    { title: "CVT Case", text: "Lighter case that ducts cooling air to the primary and secondary sheaves." },
    { title: "Logger Board", text: "Logs up to 16 sensors at once, with CAN linking the front and rear boards." },
    { title: "Friction Clutch", text: "Smoother engagement than the dog clutch, and doubles as a torque limiter protecting the front diff." },
    { title: "Vehicle Wiring", text: "Silicone-wire harness and abrasion-resistant loom rated from −30 °C to 150 °C." },
    { title: "3D Printed CV Boots", text: "85A TPU boots that use layer lines to control crack growth, making them very hard to tear." },
    { title: "Custom Cardan Joints", text: "Single universal joints with 40° of allowable misalignment." },
    { title: "4WD Drivetrain", text: "The Baja four-wheel-drive drivetrain system." },
    { title: "Vehicle Guarding", text: "Guards on all rotating drivetrain and steering parts to protect the driver." }
  ],

  /* ---------- Experience (sorted newest first automatically) ----------
     start / end: "YYYY-MM". Leave end empty ("") for Present. */
  experience: [
    {
      role: "Design Engineer / Cryostat Technician",
      org: "t0.technology",
      start: "2026-06", end: "",
      text: "Design engineering and cryostat work at a company building precision microwave control and readout systems for superconducting sensors, qubits and radio astronomy instruments."
    },
    {
      role: "Design Engineer",
      org: "Finition MPC",
      start: "2026-02", end: "2026-05",
      text: "Designed jigs for large-scale manufacturing of thousands of parts, and modifications to CNC saws and mills so they could machine parts beyond their usual capabilities."
    },
    {
      role: "Baja Technical Director",
      org: "Concordia SAE Baja Racing",
      start: "2026-01", end: "",
      text: "Designing and reviewing subsystem designs, engineering drawings and vehicle proposals. Leading system integration toward the next vehicle."
    },
    {
      role: "President",
      org: "Concordia SAE",
      start: "2024-05", end: "2026-05",
      text: "Managed members, finances and council, and worked with university staff so the Formula, Baja and Aerodesign teams could compete at the highest level. Incorporated the chapter as a non-profit and doubled membership."
    },
    {
      role: "NPI Buyer (Co-op)",
      org: "Pratt & Whitney Canada",
      start: "2024-09", end: "2024-12",
      text: "Helped bring new parts from engineering to vendors, creating engineering drawings and working out vendor contracts."
    }
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: "CAD & Simulation", items: ["SolidWorks", "Fusion 360", "ANSYS Structural", "ANSYS Thermal", "ANSYS Fluent", "LS-DYNA", "Engineering Drawings", "GD&T"] },
    { group: "Electronics & Code", items: ["Vehicle Wiring", "PCB Design", "Python", "C / C++", "FreeRTOS", "ESP32", "CAN Bus"] },
    { group: "Manufacturing", items: ["CNC Machining", "3D Printing (FDM)", "MIG / TIG Welding", "Woodworking", "Fabrication"] }
  ],

  /* ---------- About / Education ---------- */
  about: [
    "I'm a mechanical engineering co-op student at Concordia University. I love throwing myself into new projects and learning new skills, and I'm passionate about vehicle design, machining, racing and woodworking.",
    "Most of my engineering lives in Concordia SAE and Baja Racing, where I've worked on nearly every subsystem of the car. Outside of that I paint, draw and photograph motorsport. If you'd like to work together, reach out."
  ],
  education: [
    { level: "University", school: "Concordia University", detail: "B.Eng. Mechanical Engineering (Co-op)" },
    { level: "CEGEP", school: "Marianopolis College", detail: "" },
    { level: "High School", school: "Loyola High School", detail: "" }
  ],
  interests: ["Mechanical design", "Racing", "3D printing", "Woodworking", "Photography", "Painting"],

  /* ---------- Art & photography ----------
     Each collection becomes a filter tab. Add photos by adding file names. */
  gallery: [
    {
      name: "Artwork",
      items: [
        { src: "images/A1.jpg", title: "Artwork 01", caption: "" },
        { src: "images/A3.jpg", title: "Artwork 02", caption: "" },
        { src: "images/A2.jpg", title: "Artwork 03", caption: "" },
        { src: "images/A4.jpg", title: "Artwork 04", caption: "" }
      ]
    },
    {
      name: "IMSA",
      items: ["IMG_0983.JPG", "IMG_1399.JPG", "IMG_1404.JPG", "IMG_1432.JPG", "IMG_1507.JPG", "IMG_1562.JPG", "IMG_1614.JPG"].map(f => ({ src: "images/" + f }))
    },
    {
      name: "Kingston",
      items: ["IMG_0669.JPG", "IMG_0658-copy.jpg", "IMG_0678.JPG", "IMG_1699-copy.JPG"].map(f => ({ src: "images/" + f }))
    }
    // Québec photos: QC1.jpg, QC2.jpg and QC3.jpg aren't in the repo's images folder yet.
    // Upload them, then uncomment this block:
    // ,{
    //   name: "Québec",
    //   items: ["QC1.jpg", "QC2.jpg", "QC3.jpg"].map(f => ({ src: "images/" + f }))
    // }
  ]
};
