// Project data for portfolio
const projectsData = {
    'lyceumvault': {
        id: 'lyceumvault',
        name: 'LyceumVault',
        category: 'Thesis Archive System',
        tagline: 'Modern Thesis Document Management & Archive',
        image: 'images/Projects/LyceumVault.png',
        shortDescription: 'A modern web application for managing and archiving thesis documents.',
        detailedDescription: 'LyceumVault is a comprehensive thesis archive and management system built with modern web technologies. The platform streamlines the process of storing, organizing, and accessing academic thesis documents with robust authentication, email verification, and cloud-based storage. Designed for educational institutions, it provides students and faculty with secure access to research materials while maintaining data integrity and user privacy through Supabase backend integration.',
        features: [
            {
                icon: 'fas fa-book',
                title: 'Thesis Archive',
                description: 'Comprehensive digital archive system for storing and organizing thesis documents'
            },
            {
                icon: 'fas fa-shield-alt',
                title: 'Secure Authentication',
                description: 'Email verification and secure user authentication powered by Supabase'
            },
            {
                icon: 'fas fa-cloud-upload-alt',
                title: 'Cloud Storage',
                description: 'Reliable cloud-based document storage with Supabase backend'
            },
            {
                icon: 'fas fa-search',
                title: 'Advanced Search',
                description: 'Powerful search and filtering capabilities to find thesis documents quickly'
            },
            {
                icon: 'fas fa-mobile-alt',
                title: 'Responsive Design',
                description: 'Modern UI built with React and Tailwind CSS, optimized for all devices'
            },
            {
                icon: 'fas fa-code',
                title: 'Type-Safe',
                description: 'Built with TypeScript for enhanced code quality and maintainability'
            }
        ],
        techStack: [
            { name: 'React', icon: 'fab fa-react', color: 'text-blue-400' },
            { name: 'TypeScript', icon: 'fas fa-code', color: 'text-blue-600' },
            { name: 'Vite', icon: 'fas fa-bolt', color: 'text-purple-500' },
            { name: 'Tailwind CSS', icon: 'fas fa-palette', color: 'text-blue-500' },
            { name: 'Supabase', icon: 'fas fa-database', color: 'text-green-600' },
            { name: 'shadcn-ui', icon: 'fas fa-layer-group', color: 'text-gray-700' },
            { name: 'Resend', icon: 'fas fa-envelope', color: 'text-blue-500' },
            { name: 'Git', icon: 'fab fa-git-alt', color: 'text-orange-600' }
        ],
        links: {
            live: 'https://lyceumvault.netlify.app',
            github: null,
            docs: null
        }
    },
    'aceresto': {
        id: 'aceresto',
        name: 'Ace Resto',
        category: 'Event & Reservation System',
        tagline: 'Event Booking & Management Platform',
        image: 'images/Projects/Aceresto.png',
        shortDescription: 'A comprehensive web-based management solution for event venues, function halls, and catering businesses.',
        detailedDescription: 'Ace Resto Event & Reservation System is a complete event booking and restaurant management platform designed specifically for event venues, function halls, and catering businesses. The system streamlines the entire event booking process from initial reservation to payment confirmation, providing both customers and administrators with an intuitive and efficient platform. Features include real-time availability checking, multi-service selection, payment processing with GCash integration, role-based access control, and comprehensive reporting and analytics.',
        features: [
            {
                icon: 'fas fa-calendar-check',
                title: 'Online Booking System',
                description: 'Customers can book events directly through the website with real-time availability checking'
            },
            {
                icon: 'fas fa-credit-card',
                title: 'Payment Processing',
                description: 'Multiple payment methods including GCash, bank transfer, with payment proof upload'
            },
            {
                icon: 'fas fa-users-cog',
                title: 'Role-Based Access Control',
                description: 'Superuser, Admin, and User roles with custom permissions management'
            },
            {
                icon: 'fas fa-chart-bar',
                title: 'Advanced Reporting',
                description: 'Booking reports, revenue analytics, and event statistics with date filtering'
            },
            {
                icon: 'fas fa-file-invoice',
                title: 'Invoice Generation',
                description: 'Automatically generate professional invoices for bookings and events'
            },
            {
                icon: 'fas fa-bell',
                title: 'Notification System',
                description: 'Automated alerts for new bookings, status updates, and payment confirmations'
            }
        ],
        techStack: [
            { name: 'PHP', icon: 'fab fa-php', color: 'text-indigo-600' },
            { name: 'MySQL', icon: 'fas fa-database', color: 'text-blue-600' },
            { name: 'Bootstrap', icon: 'fab fa-bootstrap', color: 'text-purple-600' },
            { name: 'jQuery', icon: 'fas fa-code', color: 'text-blue-500' },
            { name: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-500' },
            { name: 'Font Awesome', icon: 'fab fa-font-awesome', color: 'text-blue-700' }
        ],
        links: {
            live: 'https://aceresto.net',
            github: null,
            docs: null
        }
    },
    'identify': {
        id: 'identify',
        name: 'iDENTify',
        category: 'Dental Patient Management System',
        tagline: 'Professional Clinical Management Platform',
        image: 'images/Projects/iDENTify_layout/admin/admin-dashboard.png',
        shortDescription: 'A comprehensive web-based dental patient management system designed to streamline clinical operations for dental clinics and schools.',
        detailedDescription: 'iDENTify is a comprehensive web-based dental patient management system designed to streamline clinical operations for dental clinics, academic institutions, and dental schools. The system provides complete solutions for managing patient information, clinical procedures, treatment records, and multi-level clinical supervision workflows. Features include multi-role authentication (Admin, Clinician, Clinical Instructor, COD), comprehensive Patient Information Records (PIR) with 5-step forms, procedure logging with auto-assignment to Clinical Instructors, and advanced analytics dashboard with real-time reporting.',
        features: [
            {
                icon: 'fas fa-user-shield',
                title: 'Multi-Role Authentication',
                description: 'Admin, Clinician, Clinical Instructor, and COD roles with role-based access control (RBAC)'
            },
            {
                icon: 'fas fa-file-medical',
                title: 'Patient Information Records',
                description: 'Multi-step patient registration with demographics, health questionnaire, dental examination, and consent forms'
            },
            {
                icon: 'fas fa-stethoscope',
                title: 'Procedure Logging',
                description: 'Comprehensive dental procedure logging with auto-assignment to available Clinical Instructors'
            },
            {
                icon: 'fas fa-user-md',
                title: 'Clinical Workflows',
                description: 'COD assigns patients to Clinical Instructors with acceptance/approval workflows'
            },
            {
                icon: 'fas fa-chart-line',
                title: 'Analytics Dashboard',
                description: 'Role-specific statistics, patient status charts, and monthly submission trends'
            },
            {
                icon: 'fas fa-moon',
                title: 'Modern UI/UX',
                description: 'Dark mode support, responsive design, and smooth animations with Tailwind CSS'
            }
        ],
        techStack: [
            { name: 'PHP', icon: 'fab fa-php', color: 'text-indigo-600' },
            { name: 'MySQL', icon: 'fas fa-database', color: 'text-blue-600' },
            { name: 'Tailwind CSS', icon: 'fas fa-palette', color: 'text-blue-500' },
            { name: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-500' },
            { name: 'Chart.js', icon: 'fas fa-chart-pie', color: 'text-purple-500' },
            { name: 'PDO', icon: 'fas fa-shield-alt', color: 'text-green-600' }
        ],
        links: {
            live: null,
            github: null,
            docs: null
        },
        hasImageViewer: true,
        imageViewerConfig: {
            userTypes: [
                { id: 'admin', name: 'Admin', count: 54 },
                { id: 'cod', name: 'COD', count: 11 },
                { id: 'clinician', name: 'Clinician', count: 44 },
                { id: 'ci', name: 'Clinical Instructor', count: 38 }
            ],
            basePath: 'images/Projects/iDENTify_layout/'
        }
    },
    'vincent-triluxe-shop': {
        id: 'vincent-triluxe-shop',
        name: 'Vincent Triluxe Shop',
        category: 'E-commerce, JavaScript',
        tagline: 'Premium Fashion E-commerce Platform',
        image: 'BSIT3A_IT8-Final-Lab_Delacruz/img/Screenshot 2025-12-13 153254.png',
        shortDescription: 'A complete e-commerce platform with product catalog, shopping cart, checkout, and admin panel.',
        detailedDescription: 'Vincent Triluxe Shop is a comprehensive e-commerce web application designed for premium fashion retail. The platform features a complete shopping experience with product browsing, advanced search and filtering, shopping cart management, user authentication with role-based access control (Admin/User), and a full checkout system. The admin panel provides inventory management, product CRUD operations, and sales analytics. Built with vanilla JavaScript, it showcases modern frontend development practices.',
        features: [
            {
                icon: 'fas fa-shopping-cart',
                title: 'Shopping Cart',
                description: 'Fully functional cart with quantity management and real-time price updates'
            },
            {
                icon: 'fas fa-search',
                title: 'Product Search & Filter',
                description: 'Advanced search with category filtering and sorting by price or name'
            },
            {
                icon: 'fas fa-user-shield',
                title: 'User Authentication',
                description: 'Login/signup system with role-based access control (Admin/User)'
            },
            {
                icon: 'fas fa-user-cog',
                title: 'Admin Panel',
                description: 'Complete admin dashboard for product and inventory management'
            },
            {
                icon: 'fas fa-credit-card',
                title: 'Checkout System',
                description: 'Streamlined checkout process with order confirmation'
            },
            {
                icon: 'fas fa-expand',
                title: 'Product Lightbox',
                description: 'Image preview with lightbox for detailed product viewing'
            }
        ],
        techStack: [
            { name: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-500' },
            { name: 'HTML5', icon: 'fab fa-html5', color: 'text-orange-500' },
            { name: 'CSS3', icon: 'fab fa-css3-alt', color: 'text-blue-500' },
            { name: 'LocalStorage', icon: 'fas fa-database', color: 'text-green-600' },
            { name: 'Boxicons', icon: 'fas fa-icons', color: 'text-purple-500' }
        ],
        links: {
            live: 'BSIT3A_IT8-Final-Lab_Delacruz/shop1-html.html',
            github: null,
            docs: null
        },
        hasMultipleDemos: true,
        demoOptions: [
            { label: 'Vincent Triluxe Shop', url: 'BSIT3A_IT8-Final-Lab_Delacruz/shop1-html.html' },
            { label: 'Admin Panel', url: 'BSIT3A_IT8-Final-Lab_Delacruz/admin-html.html' }
        ]
    },
    'attendance-system': {
        id: 'attendance-system',
        name: 'EduTrack',
        category: 'School Attendance Management System',
        tagline: 'Smart Attendance Tracking & Analytics Platform',
        image: 'images/Projects/Attendance_system_layout/login_form.png',
        shortDescription: 'A comprehensive school attendance management system with real-time analytics, email notifications, and multi-role dashboards.',
        detailedDescription: 'EduTrack is a modern school attendance management system designed to streamline attendance tracking for educational institutions. The platform features real-time analytics dashboards, automated email notifications for absent and late students, and comprehensive reporting tools. Built with React and Firebase, it provides administrators, teachers, and staff with intuitive interfaces for managing student attendance, generating reports, and monitoring attendance trends through interactive charts and visualizations.',
        features: [
            {
                icon: 'fas fa-chart-line',
                title: 'Analytics Dashboard',
                description: 'Real-time attendance metrics with weekly trends, present/absent/late breakdowns, and visual charts'
            },
            {
                icon: 'fas fa-users',
                title: 'Student Management',
                description: 'Comprehensive student enrollment, profile management, and attendance history tracking'
            },
            {
                icon: 'fas fa-clipboard-check',
                title: 'Attendance Tracking',
                description: 'Daily attendance marking with status options: Present, Absent, Late, and Excused'
            },
            {
                icon: 'fas fa-file-alt',
                title: 'Reports & Analytics',
                description: 'Generate detailed attendance reports with filtering by date range, student, and status'
            },
            {
                icon: 'fas fa-envelope',
                title: 'Email Notifications',
                description: 'Automated email alerts to parents/guardians when students are marked absent or late'
            },
            {
                icon: 'fas fa-user-shield',
                title: 'User Management',
                description: 'Role-based access control for System Administrators with secure authentication'
            }
        ],
        techStack: [
            { name: 'React', icon: 'fab fa-react', color: 'text-blue-400' },
            { name: 'TypeScript', icon: 'fas fa-code', color: 'text-blue-600' },
            { name: 'Vite', icon: 'fas fa-bolt', color: 'text-purple-500' },
            { name: 'Tailwind CSS', icon: 'fas fa-palette', color: 'text-blue-500' },
            { name: 'Firebase', icon: 'fas fa-fire', color: 'text-orange-500' },
            { name: 'Express', icon: 'fas fa-server', color: 'text-green-600' },
            { name: 'Node.js', icon: 'fab fa-node-js', color: 'text-green-500' },
            { name: 'Recharts', icon: 'fas fa-chart-bar', color: 'text-purple-600' },
            { name: 'shadcn-ui', icon: 'fas fa-layer-group', color: 'text-gray-700' },
            { name: 'Lucide React', icon: 'fas fa-icons', color: 'text-teal-500' },
            { name: 'Nodemailer', icon: 'fas fa-envelope', color: 'text-blue-600' },
            { name: 'Motion', icon: 'fas fa-magic', color: 'text-purple-500' }
        ],
        links: {
            live: 'https://notificationsys.netlify.app/',
            github: null,
            docs: null
        },
        demoCredentials: {
            email: 'admin@school.edu',
            password: 'admin12345'
        },
        hasImageViewer: true,
        imageViewerConfig: {
            userTypes: [
                { id: 'teacher', name: 'Teacher', count: 5 }
            ],
            basePath: 'images/Projects/Attendance_system_layout/'
        }
    },
    'wattwatch': {
        id: 'wattwatch',
        name: 'WattWatch',
        category: 'Mobile App, React Native, Expo',
        tagline: 'Smart Energy Consumption Tracker & Budget Manager',
        image: 'images/Projects/WattWatch_App/UI/7.DashboardScreen.jpg',
        shortDescription: 'A cross-platform mobile app (Android/iOS/Web) for monitoring household electricity consumption with real-time cost calculations, budget alerts, and appliance management.',
        detailedDescription: 'WattWatch is a cross-platform mobile application built with Expo SDK 57 and React Native 0.86 that helps users monitor and manage their household electricity consumption. The app connects to a Supabase backend for authentication, real-time data storage, and push notifications. Features include a dashboard showing monthly kWh consumption and estimated costs calculated from current Meralco rates, appliance management with CRUD operations, energy analytics with historical charts, budget alerts with local and push notifications, in-app notification center, and an admin panel for rate management.',
        features: [
            {
                icon: 'fas fa-tachometer-alt',
                title: 'Energy Dashboard',
                description: 'Real-time monthly kWh consumption, estimated cost from live Meralco rates, and top energy-consuming appliances'
            },
            {
                icon: 'fas fa-plug',
                title: 'Appliance Management',
                description: 'Add, edit, remove appliances with wattage and daily usage hours; toggle active/inactive states'
            },
            {
                icon: 'fas fa-chart-bar',
                title: 'Energy Analytics',
                description: 'Historical consumption charts and breakdowns over time with detailed energy usage trends'
            },
            {
                icon: 'fas fa-bell',
                title: 'Budget Alerts',
                description: 'Set monthly budget and alert thresholds; receive local and push notifications when approaching limits'
            },
            {
                icon: 'fas fa-envelope',
                title: 'In-App Notifications',
                description: 'Notification inbox with read/unread tracking and clear-all functionality synced with Supabase'
            },
            {
                icon: 'fas fa-user-shield',
                title: 'Authentication & Admin Panel',
                description: 'Full auth flow (signup, login, password reset, email verification) plus admin panel for rate management'
            }
        ],
        techStack: [
            { name: 'Expo SDK 57', icon: 'fas fa-bolt', color: 'text-blue-400' },
            { name: 'React Native 0.86', icon: 'fab fa-react', color: 'text-blue-400' },
            { name: 'NativeWind', icon: 'fas fa-palette', color: 'text-teal-500' },
            { name: 'Expo Router', icon: 'fas fa-route', color: 'text-purple-500' },
            { name: 'TypeScript', icon: 'fas fa-code', color: 'text-blue-600' },
            { name: 'Zustand', icon: 'fas fa-store', color: 'text-orange-500' },
            { name: 'TanStack Query', icon: 'fas fa-server', color: 'text-red-500' },
            { name: 'Supabase', icon: 'fas fa-database', color: 'text-green-600' },
            { name: 'React Hook Form', icon: 'fas fa-wpforms', color: 'text-indigo-500' },
            { name: 'Zod', icon: 'fas fa-check-circle', color: 'text-green-500' },
            { name: 'EAS Build', icon: 'fas fa-cube', color: 'text-purple-600' }
        ],
        links: {
            live: null,
            github: null,
            docs: null
        },
        hasImageViewer: true,
        imageViewerConfig: {
            userTypes: [
                { id: 'screens', name: 'App Screens', count: 17 }
            ],
            basePath: 'images/Projects/WattWatch_App/UI/',
            images: [
                '1.SignIn.jpg',
                '2.Registration.jpg',
                '3.ForgotPassword.jpg',
                '4.ResetPasswordScreen.jpg',
                '5.AboutWattWatch.jpg',
                '6.BudgetAlertNotification.jpg',
                '7.DashboardScreen.jpg',
                '8.EnergyTips.jpg',
                '9.NotificationScreen.jpg',
                '10.AppliancesScreen.jpg',
                '11.SelectAppliancesScreen.jpg',
                '12.AddAppliancesScreen.jpg',
                '13.AnalyticsScreen.jpg',
                '14.AnalyticsScreen (2).jpg',
                '15.AnalyticsScreen (3).jpg',
                '16.ProfileScreen.jpg',
                '17.AdminPanelScreen.jpg'
            ]
        }
    },
    'portfolio-template': {
        id: 'portfolio-template',
        name: 'Vincent Portfolio',
        category: 'HTML, CSS, JavaScript',
        tagline: 'Personal Portfolio & E-commerce Showcase',
        image: 'BSIT3A_IT8-Final-Lab_Delacruz/img/Screenshot 2025-12-13 152942.png',
        shortDescription: 'A personal portfolio website with animated typing effects, skills showcase, and integrated e-commerce project.',
        detailedDescription: 'Vincent Portfolio is a personal portfolio website showcasing web development skills, services, and projects. Built with modern web technologies, it features animated typing effects using Typed.js, smooth scroll animations with Waypoints, and an interactive project carousel using Owl Carousel. The portfolio includes sections for About Me, Services (Design, Development, SEO, Video Editing, Digital Marketing, App Development), Skills with animated progress bars, Projects showcase, and a Contact form.',
        features: [
            {
                icon: 'fas fa-keyboard',
                title: 'Animated Typing',
                description: 'Dynamic text animations using Typed.js for engaging hero section'
            },
            {
                icon: 'fas fa-palette',
                title: 'Services Showcase',
                description: 'Interactive service cards for Design, Development, SEO, and more'
            },
            {
                icon: 'fas fa-chart-bar',
                title: 'Skill Progress Bars',
                description: 'Animated skill bars displaying proficiency in HTML, CSS, JavaScript, SQL'
            },
            {
                icon: 'fas fa-images',
                title: 'Project Carousel',
                description: 'Owl Carousel integration for smooth project browsing experience'
            },
            {
                icon: 'fas fa-envelope',
                title: 'Contact Form',
                description: 'Professional contact section with form and social media links'
            },
            {
                icon: 'fas fa-water',
                title: 'Wave Animations',
                description: 'Beautiful animated wave effects in footer section'
            }
        ],
        techStack: [
            { name: 'HTML5', icon: 'fab fa-html5', color: 'text-orange-500' },
            { name: 'CSS3', icon: 'fab fa-css3-alt', color: 'text-blue-500' },
            { name: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-500' },
            { name: 'jQuery', icon: 'fas fa-code', color: 'text-blue-600' },
            { name: 'Typed.js', icon: 'fas fa-keyboard', color: 'text-purple-500' },
            { name: 'Owl Carousel', icon: 'fas fa-images', color: 'text-green-500' }
        ],
        links: {
            live: 'BSIT3A_IT8-Final-Lab_Delacruz/portfolio-html.html',
            github: null,
            docs: null
        }
    },
    'bulkreplace': {
        id: 'bulkreplace',
        name: 'BulkReplace',
        category: 'Utility Tool, JavaScript',
        tagline: 'Advanced Bulk Text Replacement Tool',
        image: 'images/Projects/BulkReplace/BulkReplace.png',
        shortDescription: 'A web-based utility for replacing multiple lines of text or paragraphs simultaneously.',
        detailedDescription: 'BulkReplace is a powerful, lightweight web utility designed to solve the limitations of standard "Find and Replace" tools. While typical text editors only allow replacing single words or single-line phrases, BulkReplace enables users to paste large blocks of text, multi-line paragraphs, or entire code snippets and replace them globally across a document in one click.<br><br><b>Real-World Scenario:</b> Imagine needing to update a massive configuration file, a complex legal document, or a repetitive code template where a specific multi-line block needs to be replaced entirely. Standard tools fail because they break at line breaks. BulkReplace was specifically developed to handle these exact multiline replacement scenarios effortlessly.<br><br>Built entirely with Vanilla HTML, CSS, and JavaScript, it features a modern, animated glassmorphism UI and seamless clipboard integration.',
        features: [
            {
                icon: 'fas fa-exchange-alt',
                title: 'Multi-line Replacement',
                description: 'Replace entire paragraphs, code blocks, or multi-line text exactly as formatted'
            },
            {
                icon: 'fas fa-clipboard-check',
                title: 'Smart Clipboard Integration',
                description: 'One-click copy to clipboard with fallback support for older browsers'
            },
            {
                icon: 'fas fa-bolt',
                title: 'Fast Processing',
                description: 'Instantly processes large documents using optimized string manipulation'
            },
            {
                icon: 'fas fa-paint-brush',
                title: 'Modern Animated UI',
                description: 'Features a glassmorphism design with floating particles and animated background'
            },
            {
                icon: 'fas fa-shield-alt',
                title: 'Privacy Focused',
                description: '100% client-side processing ensuring your sensitive text never leaves your browser'
            },
            {
                icon: 'fas fa-mobile-alt',
                title: 'Responsive Layout',
                description: 'Works seamlessly across desktop and mobile devices'
            }
        ],
        techStack: [
            { name: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-500' },
            { name: 'HTML5', icon: 'fab fa-html5', color: 'text-orange-500' },
            { name: 'CSS3', icon: 'fab fa-css3-alt', color: 'text-blue-500' }
        ],
        links: {
            live: 'https://bulkreplace.netlify.app/',
            github: null,
            docs: null
        }
    },
    'safe-exam': {
        id: 'safe-exam',
        name: 'Safe Exam',
        category: 'Online Examination System',
        tagline: 'Secure Proctored Online Examination Platform',
        image: 'images/Projects/Safe_Exam/Login-form.png',
        shortDescription: 'A secure, responsive online examination system with live monitoring, anti-cheating telemetry, auto-grading, and detailed analytics.',
        detailedDescription: 'Safe Exam is a production-ready online examination system built for proctored exams with around 50 concurrent students. It has separate student and teacher portals with role-based access, a custom authentication flow using bcrypt password hashing and signed JWTs, and a full exam engine with scheduled availability, question and choice randomization, countdown timers, and auto-submit on time-out. Every answer is saved immediately, so progress and remaining time are never lost on refresh.<br><br>Anti-cheating monitoring detects tab switches, window blur, fullscreen exits, copy, paste, cut, right-click, text selection, DevTools shortcuts, and idle time. Each event is timestamped, stored server-side with risk points, and rolled into a risk score (low, medium, high). The system never auto-fails a student; teachers get a live monitor, dashboards, and results with full answer review and CSV export. Security is enforced with Row Level Security, server-side grading, and answer keys that are never exposed to the client.',
        features: [
            {
                icon: 'fas fa-shield-alt',
                title: 'Anti-Cheating Monitoring',
                description: 'Detects tab switches, fullscreen exits, copy/paste, DevTools shortcuts, and idle time with a server-side risk score'
            },
            {
                icon: 'fas fa-lock',
                title: 'Secure Authentication',
                description: 'Custom login with bcrypt hashed passwords and signed JWTs, plus student and teacher role-based access'
            },
            {
                icon: 'fas fa-stopwatch',
                title: 'Exam Engine',
                description: 'Scheduled availability, countdown timer, question randomization, flag for review, and auto-submit on time-out'
            },
            {
                icon: 'fas fa-save',
                title: 'Auto-Save Answers',
                description: 'Every answer saves immediately with progress and remaining time snapshotted, so nothing is lost on refresh'
            },
            {
                icon: 'fas fa-desktop',
                title: 'Teacher Dashboard',
                description: 'Live monitor per student, submission timeline, difficulty and risk charts, and a real-time events feed'
            },
            {
                icon: 'fas fa-chart-bar',
                title: 'Results & Analytics',
                description: 'Scores, time used, risk breakdown, incident timeline, full answer review, and CSV export'
            }
        ],
        techStack: [
            { name: 'React 19', icon: 'fab fa-react', color: 'text-blue-400' },
            { name: 'TypeScript', icon: 'fas fa-code', color: 'text-blue-600' },
            { name: 'Vite', icon: 'fas fa-bolt', color: 'text-purple-500' },
            { name: 'Tailwind CSS', icon: 'fas fa-palette', color: 'text-blue-500' },
            { name: 'shadcn-ui', icon: 'fas fa-layer-group', color: 'text-gray-700' },
            { name: 'Supabase', icon: 'fas fa-database', color: 'text-green-600' },
            { name: 'PostgreSQL', icon: 'fas fa-table', color: 'text-blue-700' },
            { name: 'Chart.js', icon: 'fas fa-chart-pie', color: 'text-purple-500' },
            { name: 'React Hook Form', icon: 'fas fa-wpforms', color: 'text-indigo-500' },
            { name: 'Zod', icon: 'fas fa-check-circle', color: 'text-green-500' },
            { name: 'Netlify', icon: 'fas fa-cloud', color: 'text-teal-500' }
        ],
        links: {
            live: 'https://exam-safe.netlify.app',
            github: null,
            docs: null
        },
        demoCredentials: {
            email: 'teacher@example.com',
            password: 'teacher123'
        }
    }
};

// Make available globally
if (typeof module !== 'undefined' && module.exports) {
    module.exports = projectsData;
}