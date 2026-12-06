// Replace the placeholder copy here as your application materials become available.
window.portfolioContent = {
  name: 'Elina Zhang',
  homeProfile: {
    greeting: 'Hi, I’m Elina Zhang!',
    gpa: '3.6',
    university: 'Sichuan University',
    major: 'Computer Science and Technology',
    degree: 'Bachelor’s Degree',
    period: '2021–2025'
  },
  discipline: 'Computer Science & Technology',
  introduction: "I'm Elina Zhang, a Computer Science and Technology graduate of Sichuan University.",
  statement: 'My interests lie in game design, 3D modeling, and interactive experiences. I am particularly interested in how games can go beyond entertainment to explore personal meaning and social issues. Through imaginative virtual worlds and interactive storytelling, I hope to create experiences that encourage players to explore, reflect, and discover their own interpretations.',
  education: [{ school: 'Sichuan University', degree: 'Bachelor’s Degree · Computer Science and Technology', period: '2021–2025', detail: 'GPA 3.6' }],
  experience: [
    { year: '2026', role: 'Independent Game Developer', detail: 'TapTap Spotlight 21-Day Game Jam' },
    { year: '2026', role: 'Collaborative Game Developer', detail: '21-Day Game Jam · 10-Member Team' }
  ],
  email: '',
  computingProject: {
    title: 'Nameplate Recognition System',
    period: 'Oct 2023 – Apr 2024',
    role: 'Team member',
    overview: 'A cross-platform application built with Uniapp, bringing user management, image processing, energy-efficiency recognition, and calculation into one workflow.',
    contribution: 'My work covered registration and login, company selection, image scanning and upload, a Python calculation module, and MySQL database design and optimization.',
    designUrl: 'https://js.design/f/q_zYw_?p=0qJSUNJe5z&mode=design',
    flowchart: {
      image: 'assets/computing/nameplate-design.png',
      alt: 'JiShi Design canvas for the Nameplate Recognition System: login, registration, home, personal center, history, files, company selection, scanning, and equipment recognition results.',
      width: 3492,
      height: 2268
    },
    screens: [
      { id: 'registration', title: 'Registration', x: 2176, y: 0, width: 360, height: 640 },
      { id: 'account-login', title: 'Account login', x: 752, y: 0, width: 360, height: 640 },
      { id: 'sms-login', title: 'SMS login', x: 0, y: 0, width: 360, height: 640 },
      { id: 'company', title: 'Company selection', x: 2630, y: 813, width: 360, height: 640 },
      { id: 'home', title: 'Home', x: 2630, y: 0, width: 360, height: 640 },
      { id: 'profile', title: 'Personal center', x: 747, y: 813, width: 360, height: 640 },
      { id: 'history', title: 'History', x: 1233, y: 813, width: 360, height: 640 },
      { id: 'files', title: 'Files', x: 1697, y: 813, width: 360, height: 640 },
      { id: 'file-results', title: 'File processing results', x: 2155, y: 813, width: 360, height: 640 },
      { id: 'scan', title: 'Scanning', x: 2230, y: 1628, width: 360, height: 640 },
      { id: 'scan-review', title: 'Image confirmation', x: 2630, y: 1628, width: 360, height: 640 },
      { id: 'pump', title: 'Pump results', x: 752, y: 1628, width: 360, height: 640 },
      { id: 'motor', title: 'Motor results', x: 1233, y: 1628, width: 360, height: 640 },
      { id: 'fan', title: 'Fan results', x: 1708, y: 1628, width: 360, height: 640 },
      { id: 'radio-states', title: 'Selection states', kind: 'component', caption: false, x: 412, y: 35, width: 84, height: 144 },
      { id: 'verification-code', title: 'Verification code', kind: 'component', caption: false, x: 547, y: 35, width: 116, height: 104 },
      { id: 'login-buttons', title: 'Login button states', kind: 'component', caption: false, x: 412, y: 209, width: 317, height: 153 },
      { id: 'sms-message', title: 'Code sent', kind: 'component', x: 1192, y: 28, width: 209, height: 118 },
      { id: 'loading-message', title: 'Loading', kind: 'component', x: 1192, y: 185, width: 209, height: 118 },
      { id: 'cancel-login', title: 'Cancel login', kind: 'component', x: 1175, y: 391, width: 271, height: 152 },
      { id: 'phone-error', title: 'Phone number error', kind: 'component', x: 1485, y: 28, width: 209, height: 118 },
      { id: 'login-success', title: 'Login success', kind: 'component', x: 1486, y: 179, width: 209, height: 118 },
      { id: 'registration-success', title: 'Registration success', kind: 'component', x: 1489, y: 378, width: 209, height: 118 },
      { id: 'registration-buttons', title: 'Register button states', kind: 'component', x: 1839, y: 14, width: 317, height: 153 },
      { id: 'role-menu', title: 'Role menu', kind: 'component', x: 1836, y: 401, width: 340, height: 106 },
      { id: 'navigation-states', title: 'Navigation bar', kind: 'component', x: 3076, y: 285, width: 416, height: 387 },
      { id: 'company-buttons', title: 'Confirm button states', kind: 'component', x: 3042, y: 996, width: 172, height: 175 },
      { id: 'equipment-tabs', title: 'Equipment tabs', kind: 'component', x: 438, y: 1856, width: 216, height: 183 },
      { id: 'blur-message', title: 'Retake message', kind: 'component', x: 3077, y: 2104, width: 209, height: 118 }
    ],
    // Prototype connections checked in JiShi Design's Prototype mode.
    // Source points use normalized coordinates inside the originating item.
    connections: [
      { from: 'sms-login', at: [.72, .18], to: 'registration', action: 'Register' },
      { from: 'sms-login', at: [.25, .28], to: 'account-login', action: 'Switch login method' },
      { from: 'sms-login', at: [.87, .35], to: 'cancel-login', action: 'Open cancellation dialog' },
      { from: 'sms-login', at: [.83, .58], to: 'sms-message', action: 'Send verification code' },
      { from: 'sms-login', at: [.83, .58], to: 'verification-code', action: 'Verification code state' },
      { from: 'sms-login', at: [.88, .69], to: 'home', action: 'Release login button' },
      { from: 'sms-login', at: [.88, .69], to: 'login-success', action: 'Login feedback' },
      { from: 'sms-login', at: [.88, .69], to: 'login-buttons', action: 'Login hover state' },
      { from: 'account-login', at: [.72, .18], to: 'registration', action: 'Register' },
      { from: 'account-login', at: [.75, .28], to: 'sms-login', action: 'Switch login method' },
      { from: 'account-login', at: [.87, .35], to: 'cancel-login', action: 'Open cancellation dialog' },
      { from: 'account-login', at: [.88, .69], to: 'home', action: 'Release login button' },
      { from: 'account-login', at: [.88, .69], to: 'login-success', action: 'Login feedback' },
      { from: 'account-login', at: [.88, .69], to: 'login-buttons', action: 'Login hover state' },
      { from: 'registration', at: [.72, .14], to: 'account-login', action: 'Already have an account' },
      { from: 'registration', at: [.88, .73], to: 'role-menu', action: 'Select role' },
      { from: 'registration', at: [.88, .97], to: 'account-login', action: 'Release register button' },
      { from: 'registration', at: [.88, .97], to: 'registration-success', action: 'Registration feedback' },
      { from: 'registration', at: [.88, .97], to: 'registration-buttons', action: 'Register hover state' },
      { from: 'cancel-login', at: [.80, .89], to: 'registration', action: 'Confirm cancellation' },
      { from: 'home', at: [.35, .28], to: 'company', action: 'Edit company name' },
      { from: 'home', at: [.17, .44], to: 'scan', action: 'Scan' },
      { from: 'home', at: [.43, .44], to: 'fan', action: 'Photo' },
      { from: 'home', at: [.68, .44], to: 'files', action: 'Files' },
      { from: 'home', at: [.86, .44], to: 'history', action: 'History' },
      { from: 'home', at: [.93, .63], to: 'files', action: 'Recent file' },
      { from: 'home', at: [.93, .73], to: 'file-results', action: 'Recent processed file' },
      { from: 'home', at: [.93, .84], to: 'fan', action: 'Recent image result' },
      { from: 'home', at: [.50, .95], to: 'scan', action: 'Scan navigation' },
      { from: 'home', at: [.87, .95], to: 'profile', action: 'Personal center navigation' },
      { from: 'profile', at: [.28, .69], to: 'account-login', action: 'Log out' },
      { from: 'profile', at: [.19, .95], to: 'home', action: 'Home navigation' },
      { from: 'profile', at: [.53, .95], to: 'scan', action: 'Scan navigation' },
      { from: 'history', at: [.16, .10], to: 'home', action: 'Back' },
      { from: 'history', at: [.92, .22], to: 'files', action: 'Open history item' },
      { from: 'files', at: [.16, .10], to: 'home', action: 'Back' },
      { from: 'files', at: [.92, .22], to: 'file-results', action: 'Open file' },
      { from: 'file-results', at: [.16, .10], to: 'files', action: 'Back to files' },
      { from: 'file-results', at: [.35, .88], to: 'files', action: 'Confirm' },
      { from: 'file-results', at: [.84, .88], to: 'home', action: 'Return home' },
      { from: 'company', at: [.68, .56], to: 'home', action: 'Confirm company' },
      { from: 'scan', at: [.15, .06], to: 'home', action: 'Close scanner' },
      { from: 'scan', at: [.56, .94], to: 'blur-message', action: 'Capture feedback' },
      { from: 'blur-message', at: [1, .5], to: 'scan-review', action: 'Image review' },
      { from: 'scan-review', at: [.16, .95], to: 'scan', action: 'Retake' },
      { from: 'scan-review', at: [.59, .94], to: 'fan', action: 'Confirm image' },
      { from: 'pump', at: [.34, .34], to: 'fan', action: 'Fan tab' },
      { from: 'pump', at: [.53, .34], to: 'motor', action: 'Motor tab' },
      { from: 'pump', at: [.64, 1], to: 'home', action: 'Return home' },
      { from: 'motor', at: [.34, .34], to: 'fan', action: 'Fan tab' },
      { from: 'motor', at: [.73, .34], to: 'pump', action: 'Pump tab' },
      { from: 'motor', at: [.64, 1], to: 'home', action: 'Return home' },
      { from: 'fan', at: [.53, .34], to: 'motor', action: 'Motor tab' },
      { from: 'fan', at: [.73, .34], to: 'pump', action: 'Pump tab' },
      { from: 'fan', at: [.12, .06], to: 'scan', action: 'Back to scan' },
      { from: 'fan', at: [.64, 1], to: 'home', action: 'Return home' }
    ],
    technologies: ['Vue.js', 'Uniapp', 'HTML / CSS / JavaScript', 'Python', 'MySQL'],
    workflow: [
      { id: 'access', name: 'Access', title: 'User access & company selection', description: 'Registration, login, and company selection establish user identity and access control before image processing begins.', tags: ['Registration', 'Login', 'Company selection'], output: 'Authenticated user & company context' },
      { id: 'capture', name: 'Capture', title: 'Image scanning & upload', description: 'Scanning and upload features collect nameplate images and support the image-processing workflow.', tags: ['Image scanning', 'Image upload', 'Image processing'], output: 'Collected nameplate images' },
      { id: 'calculate', name: 'Calculate', title: 'Energy-efficiency recognition & calculation', description: 'The application supports energy-efficiency recognition and calculation. I wrote a Python calculation module to support its data processing.', tags: ['Recognition', 'Python', 'Calculation'], output: 'Energy-efficiency calculation results' },
      { id: 'store', name: 'Store', title: 'Database design & optimization', description: 'MySQL stores user information, image data, and energy-efficiency calculation results. My work included database design and optimization.', tags: ['User information', 'Image data', 'Calculation results'], output: 'Stored project data in MySQL' }
    ]
  },
  visualStudies: [
  {
    "id": "dual-blades",
    "title": "Dual Blades",
    "wireframe": {
      "image": "assets/visual/dual-blades-wireframe.png",
      "width": 710,
      "height": 1092
    },
    "render": {
      "image": "assets/visual/dual-blades-render.jpg",
      "width": 960,
      "height": 540
    }
  },
  {
    "id": "robot",
    "title": "Robot",
    "wireframe": {
      "image": "assets/visual/robot-wireframe.png",
      "width": 956,
      "height": 1169
    },
    "render": {
      "image": "assets/visual/robot-render.png",
      "width": 1096,
      "height": 1654
    }
  },
  {
    "id": "sword",
    "title": "Sword",
    "wireframe": {
      "image": "assets/visual/sword-wireframe.png",
      "width": 976,
      "height": 898
    },
    "render": {
      "image": "assets/visual/sword-render.png",
      "width": 2402,
      "height": 1674
    }
  },
  {
    "id": "house",
    "title": "House",
    "wireframe": {
      "image": "assets/visual/house-wireframe.png",
      "width": 1454,
      "height": 976
    },
    "render": {
      "image": "assets/visual/house-render.png",
      "width": 2019,
      "height": 1337
    }
  }
],
  projects: [
  {
    "id": "01",
    "title": "Cardboard World",
    "subtitle": "3D Concept Art & Environment Design",
    "cover": "assets/projects/01/cover.webp",
    "pdf": "assets/projects/01/original.pdf",
    "pages": [
      {
        "image": "assets/projects/01/page-01.webp",
        "width": 2400,
        "height": 5180,
        "links": []
      }
    ]
  },
  {
    "id": "02",
    "title": "Relics of Chang'an",
    "subtitle": "Board Game Design",
    "cover": "assets/projects/02/cover.webp",
    "pdf": "assets/projects/02/original.pdf",
    "pages": [
      {
        "image": "assets/projects/02/page-01.webp",
        "width": 2400,
        "height": 5186,
        "links": []
      }
    ]
  },
  {
    "id": "03",
    "title": "N-01",
    "subtitle": "An Interactive Investigation",
    "cover": "assets/projects/03/cover.webp",
    "pdf": "assets/projects/03/original.pdf",
    "pages": [
      {
        "image": "assets/projects/03/page-01.webp",
        "width": 2400,
        "height": 5176,
        "links": [
          {
            "href": "https://youtu.be/d-Cz2NlIjWk",
            "label": "Watch gameplay video",
            "left": 3.1024759377494013,
            "top": 14.621656125092525,
            "width": 30.067993056664005,
            "height": 0.975044522575868
          },
          {
            "href": "https://elinahu.github.io/N-01/",
            "label": "Play N-01",
            "left": 73.86272944932163,
            "top": 98.31718258697262,
            "width": 4.743659177972868,
            "height": 0.9044949296817173
          }
        ]
      }
    ]
  },
  {
    "id": "04",
    "title": "Magic Repair Shop",
    "subtitle": "2D Physics Puzzle",
    "cover": "assets/projects/04/cover.webp",
    "pdf": "assets/projects/04/original.pdf",
    "pages": [
      {
        "image": "assets/projects/04/page-01.webp",
        "width": 2400,
        "height": 3444,
        "links": [
          {
            "href": "https://youtu.be/B2vQEl85d9U",
            "label": "Watch gameplay video",
            "left": 34.726875,
            "top": 21.923610315026487,
            "width": 21.906093760000005,
            "height": 1.53889590186785
          }
        ]
      }
    ]
  }
]
};
