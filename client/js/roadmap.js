document.addEventListener("DOMContentLoaded", () => {

    const categorySelect =
        document.getElementById("categorySelect");

    const skillSelect =
        document.getElementById("skillSelect");

    const generateBtn =
        document.getElementById("generateBtn");

    const roadmapContent =
        document.getElementById("roadmapContent");


    // =========================================
    // ROADMAP CATEGORIES
    // =========================================

    const roadmapData = {

        "Programming Languages": [
            "JavaScript",
            "Python",
            "Java",
            "TypeScript",
            "Go",
            "Rust"
        ],

        "Frameworks & Libraries": [
            "React",
            "Angular",
            "Vue.js",
            "Django",
            "Node.js"
        ],

        "Web Development": [
            "Frontend Development",
            "Backend Development",
            "Full Stack Development"
        ],

        "Data Science & AI": [
            "Python for Data Science",
            "Machine Learning",
            "Data Science",
            "Deep Learning",
            "Artificial Intelligence"
        ],

        "DevOps & Cloud": [
            "Docker",
            "Kubernetes",
            "AWS",
            "Azure",
            "CI/CD",
            "Linux"
        ],

        "Mobile Development": [
            "React Native",
            "Android Development",
            "iOS Development",
            "Flutter"
        ],

        "Specialized Skills": [
            "System Design",
            "Blockchain",
            "Cyber Security",
            "Git & GitHub",
            "Software Architecture",
            "Testing"
        ],

        "Databases": [
            "MongoDB",
            "MySQL",
            "PostgreSQL"
        ]
    };


    // =========================================
    // ALL SKILL ROADMAPS
    // =========================================

    const skillRoadmaps = {

        // =========================================
        // PROGRAMMING LANGUAGES
        // =========================================

        "JavaScript": {
            description:
                "Master JavaScript from fundamentals to advanced web development.",

            steps: [
                {
                    title: "JavaScript Fundamentals",
                    topics: [
                        "Variables & Data Types",
                        "Control Flow",
                        "Functions",
                        "Arrays",
                        "Objects"
                    ]
                },
                {
                    title: "Core JavaScript",
                    topics: [
                        "ES6+ Features",
                        "Destructuring",
                        "Spread & Rest",
                        "Scope",
                        "Closures"
                    ]
                },
                {
                    title: "DOM & Browser APIs",
                    topics: [
                        "DOM Manipulation",
                        "Events",
                        "Forms",
                        "Local Storage",
                        "Browser APIs"
                    ]
                },
                {
                    title: "Asynchronous JavaScript",
                    topics: [
                        "Callbacks",
                        "Promises",
                        "Async/Await",
                        "Fetch API",
                        "Error Handling"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Todo App",
                        "Weather App",
                        "Quiz App",
                        "Movie Search App",
                        "E-commerce Cart"
                    ]
                }
            ]
        },


        "Python": {
            description:
                "Build a strong Python foundation and progress toward real-world development.",

            steps: [
                {
                    title: "Python Fundamentals",
                    topics: [
                        "Variables & Types",
                        "Control Flow",
                        "Functions",
                        "Lists",
                        "Dictionaries"
                    ]
                },
                {
                    title: "Core Python",
                    topics: [
                        "Tuples",
                        "Sets",
                        "List Comprehensions",
                        "File Handling",
                        "Exception Handling"
                    ]
                },
                {
                    title: "Object-Oriented Python",
                    topics: [
                        "Classes",
                        "Objects",
                        "Inheritance",
                        "Encapsulation",
                        "Polymorphism"
                    ]
                },
                {
                    title: "Libraries & APIs",
                    topics: [
                        "Modules",
                        "Packages",
                        "Requests",
                        "JSON",
                        "Working with APIs"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Guessing Game",
                        "Web Scraper",
                        "Data Analysis",
                        "API Consumer",
                        "Automation Tool"
                    ]
                }
            ]
        },


        "Java": {
            description:
                "Build strong Java programming and object-oriented programming skills.",

            steps: [
                {
                    title: "Java Fundamentals",
                    topics: [
                        "Syntax",
                        "Variables",
                        "Data Types",
                        "Control Flow",
                        "Methods"
                    ]
                },
                {
                    title: "Object-Oriented Programming",
                    topics: [
                        "Classes",
                        "Objects",
                        "Inheritance",
                        "Polymorphism",
                        "Encapsulation"
                    ]
                },
                {
                    title: "Core Java",
                    topics: [
                        "Collections",
                        "Exception Handling",
                        "File I/O",
                        "Generics",
                        "JDBC"
                    ]
                },
                {
                    title: "Advanced Java",
                    topics: [
                        "Multithreading",
                        "Streams",
                        "Lambda Expressions",
                        "Design Patterns",
                        "Spring Boot Basics"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Banking Application",
                        "Student Management",
                        "Quiz Application",
                        "REST API",
                        "Spring Boot App"
                    ]
                }
            ]
        },


        "TypeScript": {
            description:
                "Learn TypeScript to build safer and scalable JavaScript applications.",

            steps: [
                {
                    title: "TypeScript Fundamentals",
                    topics: [
                        "Types",
                        "Variables",
                        "Functions",
                        "Arrays",
                        "Objects"
                    ]
                },
                {
                    title: "Type System",
                    topics: [
                        "Interfaces",
                        "Type Aliases",
                        "Union Types",
                        "Intersection Types",
                        "Enums"
                    ]
                },
                {
                    title: "Advanced Types",
                    topics: [
                        "Generics",
                        "Utility Types",
                        "Type Guards",
                        "Mapped Types",
                        "Conditional Types"
                    ]
                },
                {
                    title: "Web Development",
                    topics: [
                        "Modules",
                        "DOM",
                        "Async/Await",
                        "APIs",
                        "Configuration"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "API Client",
                        "React + TypeScript",
                        "Dashboard",
                        "NPM Library",
                        "Full Stack App"
                    ]
                }
            ]
        },


        "Go": {
            description:
                "Learn Go for efficient backend and cloud-native development.",

            steps: [
                {
                    title: "Go Fundamentals",
                    topics: [
                        "Variables & Types",
                        "Functions",
                        "Slices",
                        "Maps",
                        "Structs"
                    ]
                },
                {
                    title: "Core Go",
                    topics: [
                        "Pointers",
                        "Interfaces",
                        "Error Handling",
                        "Packages",
                        "JSON"
                    ]
                },
                {
                    title: "Concurrency",
                    topics: [
                        "Goroutines",
                        "Channels",
                        "Synchronization",
                        "Worker Pools",
                        "Context"
                    ]
                },
                {
                    title: "Backend Development",
                    topics: [
                        "HTTP Servers",
                        "REST APIs",
                        "Middleware",
                        "Databases",
                        "gRPC"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "CLI Tool",
                        "REST API",
                        "Web Scraper",
                        "Chat Server",
                        "Backend Service"
                    ]
                }
            ]
        },


        "Rust": {
            description:
                "Learn Rust fundamentals, memory safety and systems programming.",

            steps: [
                {
                    title: "Rust Fundamentals",
                    topics: [
                        "Syntax",
                        "Variables",
                        "Data Types",
                        "Structs",
                        "Enums"
                    ]
                },
                {
                    title: "Memory Safety",
                    topics: [
                        "Ownership",
                        "Borrowing",
                        "References",
                        "Lifetimes",
                        "Smart Pointers"
                    ]
                },
                {
                    title: "Core Rust",
                    topics: [
                        "Traits",
                        "Generics",
                        "Error Handling",
                        "Modules",
                        "Collections"
                    ]
                },
                {
                    title: "Advanced Rust",
                    topics: [
                        "Concurrency",
                        "Async/Await",
                        "Macros",
                        "Unsafe Rust",
                        "FFI"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "CLI Tool",
                        "Web Server",
                        "JSON Parser",
                        "Async API",
                        "WASM Module"
                    ]
                }
            ]
        },


        // =========================================
        // FRAMEWORKS & LIBRARIES
        // =========================================

        "React": {
            description:
                "Learn React and build modern component-based web applications.",

            steps: [
                {
                    title: "React Fundamentals",
                    topics: [
                        "JSX",
                        "Components",
                        "Props",
                        "State",
                        "Events"
                    ]
                },
                {
                    title: "Core React",
                    topics: [
                        "Lists",
                        "Conditional Rendering",
                        "Forms",
                        "Component Communication",
                        "Composition"
                    ]
                },
                {
                    title: "React Hooks",
                    topics: [
                        "useState",
                        "useEffect",
                        "useContext",
                        "useRef",
                        "Custom Hooks"
                    ]
                },
                {
                    title: "Advanced React",
                    topics: [
                        "Routing",
                        "State Management",
                        "Performance",
                        "Testing",
                        "Accessibility"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Todo App",
                        "Weather App",
                        "Movie App",
                        "Dashboard",
                        "E-commerce UI"
                    ]
                }
            ]
        },


        "Angular": {
            description:
                "Learn Angular to build scalable component-based web applications.",

            steps: [
                {
                    title: "Angular Fundamentals",
                    topics: [
                        "Angular CLI",
                        "Project Structure",
                        "Components",
                        "Templates",
                        "Data Binding"
                    ]
                },
                {
                    title: "Components & Directives",
                    topics: [
                        "Component Communication",
                        "Input & Output",
                        "Directives",
                        "Pipes",
                        "Lifecycle Hooks"
                    ]
                },
                {
                    title: "Services & Dependency Injection",
                    topics: [
                        "Services",
                        "Dependency Injection",
                        "Providers",
                        "Reusable Services",
                        "Modules"
                    ]
                },
                {
                    title: "Routing & Forms",
                    topics: [
                        "Angular Router",
                        "Route Parameters",
                        "Reactive Forms",
                        "Validation",
                        "Route Guards"
                    ]
                },
                {
                    title: "APIs & Projects",
                    topics: [
                        "HttpClient",
                        "REST APIs",
                        "RxJS",
                        "Error Handling",
                        "Angular Projects"
                    ]
                }
            ]
        },


        "Vue.js": {
            description:
                "Learn Vue.js and build reactive modern web applications.",

            steps: [
                {
                    title: "Vue Fundamentals",
                    topics: [
                        "Vue 3",
                        "Templates",
                        "Components",
                        "Props",
                        "Events"
                    ]
                },
                {
                    title: "Reactivity",
                    topics: [
                        "ref",
                        "reactive",
                        "computed",
                        "watch",
                        "Lifecycle Hooks"
                    ]
                },
                {
                    title: "Composition API",
                    topics: [
                        "Composables",
                        "Component Communication",
                        "Forms",
                        "Lists",
                        "Conditional Rendering"
                    ]
                },
                {
                    title: "Advanced Vue",
                    topics: [
                        "Vue Router",
                        "Pinia",
                        "API Integration",
                        "Testing",
                        "Performance"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Todo App",
                        "Dashboard",
                        "Weather App",
                        "E-commerce",
                        "SPA"
                    ]
                }
            ]
        },


        "Django": {
            description:
                "Learn Django for building secure and scalable Python web applications.",

            steps: [
                {
                    title: "Django Fundamentals",
                    topics: [
                        "Project Setup",
                        "Apps",
                        "URLs",
                        "Views",
                        "Templates"
                    ]
                },
                {
                    title: "Models & ORM",
                    topics: [
                        "Models",
                        "Migrations",
                        "ORM",
                        "Relationships",
                        "Admin Panel"
                    ]
                },
                {
                    title: "Forms & Authentication",
                    topics: [
                        "Forms",
                        "Validation",
                        "Authentication",
                        "Sessions",
                        "Permissions"
                    ]
                },
                {
                    title: "APIs",
                    topics: [
                        "Django REST Framework",
                        "Serializers",
                        "REST APIs",
                        "JWT",
                        "Middleware"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Blog",
                        "Todo App",
                        "E-commerce",
                        "Authentication API",
                        "Social Platform"
                    ]
                }
            ]
        },


        "Node.js": {
            description:
                "Learn Node.js for building scalable backend applications.",

            steps: [
                {
                    title: "Node.js Fundamentals",
                    topics: [
                        "Node Runtime",
                        "Modules",
                        "NPM",
                        "File System",
                        "Events"
                    ]
                },
                {
                    title: "Express.js",
                    topics: [
                        "Express Setup",
                        "Routes",
                        "Middleware",
                        "Requests",
                        "Responses"
                    ]
                },
                {
                    title: "Databases",
                    topics: [
                        "MongoDB",
                        "Mongoose",
                        "SQL",
                        "CRUD",
                        "Data Modeling"
                    ]
                },
                {
                    title: "Authentication & Security",
                    topics: [
                        "JWT",
                        "Sessions",
                        "Authorization",
                        "Password Hashing",
                        "API Security"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Authentication API",
                        "Quiz Backend",
                        "Finance Tracker",
                        "E-commerce API",
                        "REST Service"
                    ]
                }
            ]
        },


        // =========================================
        // WEB DEVELOPMENT
        // =========================================

        "Frontend Development": {
            description:
                "Become a strong frontend developer by mastering client-side development.",

            steps: [
                {
                    title: "HTML & CSS",
                    topics: [
                        "Semantic HTML",
                        "Forms",
                        "Accessibility",
                        "CSS Box Model",
                        "Responsive Design"
                    ]
                },
                {
                    title: "CSS Layout",
                    topics: [
                        "Flexbox",
                        "CSS Grid",
                        "Positioning",
                        "Animations",
                        "Media Queries"
                    ]
                },
                {
                    title: "JavaScript",
                    topics: [
                        "DOM",
                        "Events",
                        "Arrays & Objects",
                        "Async JavaScript",
                        "Fetch API"
                    ]
                },
                {
                    title: "Modern Frontend",
                    topics: [
                        "React",
                        "Components",
                        "State",
                        "Routing",
                        "API Integration"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Portfolio",
                        "Weather App",
                        "Dashboard",
                        "E-commerce Frontend",
                        "Production Website"
                    ]
                }
            ]
        },


        "Backend Development": {
            description:
                "Learn how to build APIs, databases and secure backend systems.",

            steps: [
                {
                    title: "Backend Fundamentals",
                    topics: [
                        "Client Server Architecture",
                        "HTTP",
                        "REST APIs",
                        "JSON",
                        "Status Codes"
                    ]
                },
                {
                    title: "Server Development",
                    topics: [
                        "Node.js",
                        "Express.js",
                        "Routing",
                        "Middleware",
                        "Error Handling"
                    ]
                },
                {
                    title: "Databases",
                    topics: [
                        "SQL",
                        "MongoDB",
                        "CRUD",
                        "Relationships",
                        "Indexes"
                    ]
                },
                {
                    title: "Authentication & Security",
                    topics: [
                        "JWT",
                        "Sessions",
                        "Authorization",
                        "Password Hashing",
                        "API Security"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Authentication API",
                        "Blog Backend",
                        "Finance API",
                        "E-commerce Backend",
                        "Production Service"
                    ]
                }
            ]
        },


        "Full Stack Development": {
            description:
                "Learn frontend, backend and databases to become a full stack developer.",

            steps: [
                {
                    title: "Frontend",
                    topics: [
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "Responsive Design",
                        "React"
                    ]
                },
                {
                    title: "Backend",
                    topics: [
                        "Node.js",
                        "Express",
                        "REST APIs",
                        "Middleware",
                        "Authentication"
                    ]
                },
                {
                    title: "Database",
                    topics: [
                        "MongoDB",
                        "SQL",
                        "CRUD",
                        "Data Modeling",
                        "Indexes"
                    ]
                },
                {
                    title: "Deployment",
                    topics: [
                        "Git",
                        "Environment Variables",
                        "Docker",
                        "Cloud Deployment",
                        "CI/CD"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Social Platform",
                        "E-commerce",
                        "Finance Tracker",
                        "Learning Platform",
                        "Full Stack App"
                    ]
                }
            ]
        },


        // =========================================
        // DATA SCIENCE & AI
        // =========================================

        "Python for Data Science": {
            description:
                "Learn Python tools and techniques used for data analysis.",

            steps: [
                {
                    title: "Python Fundamentals",
                    topics: [
                        "Variables",
                        "Functions",
                        "Lists",
                        "Dictionaries",
                        "File Handling"
                    ]
                },
                {
                    title: "NumPy",
                    topics: [
                        "Arrays",
                        "Indexing",
                        "Array Operations",
                        "Broadcasting",
                        "Math Functions"
                    ]
                },
                {
                    title: "Pandas",
                    topics: [
                        "Series",
                        "DataFrames",
                        "Filtering",
                        "Grouping",
                        "Data Cleaning"
                    ]
                },
                {
                    title: "Visualization",
                    topics: [
                        "Matplotlib",
                        "Charts",
                        "Correlation",
                        "Distributions",
                        "Dashboards"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Sales Analysis",
                        "Student Analysis",
                        "Financial Analysis",
                        "Data Dashboard",
                        "EDA Project"
                    ]
                }
            ]
        },


        "Machine Learning": {
            description:
                "Learn machine learning from fundamentals to real-world predictive models.",

            steps: [
                {
                    title: "ML Fundamentals",
                    topics: [
                        "What is Machine Learning",
                        "Supervised Learning",
                        "Unsupervised Learning",
                        "Training Data",
                        "Testing Data"
                    ]
                },
                {
                    title: "Data Preparation",
                    topics: [
                        "NumPy",
                        "Pandas",
                        "Data Cleaning",
                        "Feature Engineering",
                        "Data Visualization"
                    ]
                },
                {
                    title: "Supervised Learning",
                    topics: [
                        "Linear Regression",
                        "Logistic Regression",
                        "Decision Trees",
                        "Random Forest",
                        "K-Nearest Neighbors"
                    ]
                },
                {
                    title: "Unsupervised Learning",
                    topics: [
                        "Clustering",
                        "K-Means",
                        "PCA",
                        "Dimensionality Reduction",
                        "Anomaly Detection"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "House Price Prediction",
                        "Spam Detection",
                        "Customer Segmentation",
                        "Recommendation System",
                        "Model Deployment"
                    ]
                }
            ]
        },


        "Data Science": {
            description:
                "Develop the skills needed to analyze data and extract useful insights.",

            steps: [
                {
                    title: "Statistics",
                    topics: [
                        "Mean",
                        "Median",
                        "Variance",
                        "Probability",
                        "Distributions"
                    ]
                },
                {
                    title: "Data Tools",
                    topics: [
                        "NumPy",
                        "Pandas",
                        "Data Cleaning",
                        "Data Transformation",
                        "SQL"
                    ]
                },
                {
                    title: "Visualization",
                    topics: [
                        "Matplotlib",
                        "Seaborn",
                        "Charts",
                        "Correlation",
                        "Dashboards"
                    ]
                },
                {
                    title: "Analytics & ML",
                    topics: [
                        "Hypothesis Testing",
                        "A/B Testing",
                        "Regression",
                        "Classification",
                        "Model Evaluation"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Sales Analysis",
                        "Customer Analysis",
                        "Churn Prediction",
                        "Forecasting",
                        "Data Portfolio"
                    ]
                }
            ]
        },


        "Deep Learning": {
            description:
                "Learn neural networks and deep learning techniques.",

            steps: [
                {
                    title: "Neural Networks",
                    topics: [
                        "Neurons",
                        "Activation Functions",
                        "Loss Functions",
                        "Gradient Descent",
                        "Backpropagation"
                    ]
                },
                {
                    title: "Training",
                    topics: [
                        "Optimizers",
                        "Learning Rate",
                        "Batch Size",
                        "Regularization",
                        "Validation"
                    ]
                },
                {
                    title: "Computer Vision",
                    topics: [
                        "CNNs",
                        "Image Classification",
                        "Object Detection",
                        "Transfer Learning",
                        "GANs"
                    ]
                },
                {
                    title: "Sequence Models",
                    topics: [
                        "RNNs",
                        "LSTM",
                        "GRU",
                        "Sequence Data",
                        "Transformers"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Image Classifier",
                        "Object Detection",
                        "Sentiment Analysis",
                        "Language Model",
                        "AI Application"
                    ]
                }
            ]
        },


        "Artificial Intelligence": {
            description:
                "Explore AI concepts and build intelligent applications.",

            steps: [
                {
                    title: "AI Fundamentals",
                    topics: [
                        "Artificial Intelligence",
                        "Agents",
                        "Search",
                        "Problem Solving",
                        "Knowledge Representation"
                    ]
                },
                {
                    title: "Machine Learning",
                    topics: [
                        "Supervised Learning",
                        "Unsupervised Learning",
                        "Regression",
                        "Classification",
                        "Clustering"
                    ]
                },
                {
                    title: "Deep Learning",
                    topics: [
                        "Neural Networks",
                        "CNNs",
                        "RNNs",
                        "Transformers",
                        "Transfer Learning"
                    ]
                },
                {
                    title: "Generative AI",
                    topics: [
                        "Large Language Models",
                        "Prompt Engineering",
                        "Embeddings",
                        "RAG",
                        "AI Applications"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Chatbot",
                        "Recommendation System",
                        "Image Classifier",
                        "AI Assistant",
                        "Generative AI App"
                    ]
                }
            ]
        },


        // =========================================
        // DEVOPS & CLOUD
        // =========================================

        "Docker": {
            description:
                "Learn containerization with Docker.",

            steps: [
                {
                    title: "Docker Fundamentals",
                    topics: [
                        "Containers",
                        "Images",
                        "Docker CLI",
                        "Docker Hub",
                        "Container Lifecycle"
                    ]
                },
                {
                    title: "Dockerfiles",
                    topics: [
                        "Dockerfile",
                        "Build Context",
                        "Environment Variables",
                        "Volumes",
                        "Image Layers"
                    ]
                },
                {
                    title: "Networking",
                    topics: [
                        "Docker Networks",
                        "Port Mapping",
                        "Container Communication",
                        "Volumes",
                        "Persistent Data"
                    ]
                },
                {
                    title: "Docker Compose",
                    topics: [
                        "Compose Files",
                        "Services",
                        "Multi-container Apps",
                        "Dependencies",
                        "Environment Configuration"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Node App",
                        "MongoDB + Node",
                        "Full Stack App",
                        "Production Setup",
                        "Deployment"
                    ]
                }
            ]
        },


        "Kubernetes": {
            description:
                "Learn Kubernetes for container orchestration.",

            steps: [
                {
                    title: "Kubernetes Fundamentals",
                    topics: [
                        "Clusters",
                        "Nodes",
                        "Pods",
                        "Containers",
                        "kubectl"
                    ]
                },
                {
                    title: "Workloads",
                    topics: [
                        "Deployments",
                        "ReplicaSets",
                        "Services",
                        "ConfigMaps",
                        "Secrets"
                    ]
                },
                {
                    title: "Networking & Storage",
                    topics: [
                        "Services",
                        "Ingress",
                        "Networking",
                        "Persistent Volumes",
                        "Storage"
                    ]
                },
                {
                    title: "Scaling & Monitoring",
                    topics: [
                        "Horizontal Scaling",
                        "Autoscaling",
                        "Health Checks",
                        "Logs",
                        "Monitoring"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Web App Deployment",
                        "API Deployment",
                        "Database Deployment",
                        "Production Cluster",
                        "Monitoring"
                    ]
                }
            ]
        },


        "AWS": {
            description:
                "Learn the core AWS services used for cloud development.",

            steps: [
                {
                    title: "AWS Fundamentals",
                    topics: [
                        "Cloud Computing",
                        "AWS Console",
                        "Regions",
                        "Availability Zones",
                        "IAM"
                    ]
                },
                {
                    title: "Compute",
                    topics: [
                        "EC2",
                        "Lambda",
                        "Auto Scaling",
                        "Load Balancers",
                        "Elastic Beanstalk"
                    ]
                },
                {
                    title: "Storage & Databases",
                    topics: [
                        "S3",
                        "RDS",
                        "DynamoDB",
                        "EBS",
                        "Backup"
                    ]
                },
                {
                    title: "Networking",
                    topics: [
                        "VPC",
                        "Subnets",
                        "Security Groups",
                        "Route Tables",
                        "CloudFront"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Web Deployment",
                        "Serverless API",
                        "Cloud Database",
                        "Production App",
                        "AWS Architecture"
                    ]
                }
            ]
        },


        "Azure": {
            description:
                "Learn Microsoft Azure for cloud development and deployment.",

            steps: [
                {
                    title: "Azure Fundamentals",
                    topics: [
                        "Azure Portal",
                        "Subscriptions",
                        "Resource Groups",
                        "Identity",
                        "Regions"
                    ]
                },
                {
                    title: "Compute",
                    topics: [
                        "Virtual Machines",
                        "App Service",
                        "Functions",
                        "Containers",
                        "Scaling"
                    ]
                },
                {
                    title: "Storage & Databases",
                    topics: [
                        "Blob Storage",
                        "SQL Database",
                        "Cosmos DB",
                        "Storage Accounts",
                        "Backup"
                    ]
                },
                {
                    title: "Networking",
                    topics: [
                        "Virtual Networks",
                        "Subnets",
                        "Load Balancers",
                        "DNS",
                        "Security"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Web App",
                        "Serverless API",
                        "Cloud Database",
                        "Azure Deployment",
                        "Production App"
                    ]
                }
            ]
        },


        "CI/CD": {
            description:
                "Learn continuous integration and continuous delivery.",

            steps: [
                {
                    title: "CI/CD Fundamentals",
                    topics: [
                        "Continuous Integration",
                        "Continuous Delivery",
                        "Continuous Deployment",
                        "Build Pipelines",
                        "Automation"
                    ]
                },
                {
                    title: "Git Workflow",
                    topics: [
                        "Branches",
                        "Pull Requests",
                        "Merge",
                        "Code Review",
                        "Git Hooks"
                    ]
                },
                {
                    title: "Pipeline Configuration",
                    topics: [
                        "GitHub Actions",
                        "Workflow Files",
                        "Build Jobs",
                        "Environment Variables",
                        "Secrets"
                    ]
                },
                {
                    title: "Testing & Deployment",
                    topics: [
                        "Automated Testing",
                        "Build Artifacts",
                        "Deployment",
                        "Rollback",
                        "Monitoring"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Node Pipeline",
                        "React Deployment",
                        "Docker Pipeline",
                        "Full CI/CD Workflow",
                        "Production Pipeline"
                    ]
                }
            ]
        },


        "Linux": {
            description:
                "Master Linux fundamentals and command-line skills.",

            steps: [
                {
                    title: "Linux Fundamentals",
                    topics: [
                        "Linux Distributions",
                        "File System",
                        "Terminal",
                        "Users",
                        "Permissions"
                    ]
                },
                {
                    title: "Linux Commands",
                    topics: [
                        "ls",
                        "cd",
                        "mkdir",
                        "cp",
                        "mv"
                    ]
                },
                {
                    title: "Processes & Networking",
                    topics: [
                        "Processes",
                        "Services",
                        "Ports",
                        "SSH",
                        "Networking Commands"
                    ]
                },
                {
                    title: "Shell Scripting",
                    topics: [
                        "Bash",
                        "Variables",
                        "Conditions",
                        "Loops",
                        "Automation"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Server Setup",
                        "Deployment Script",
                        "Backup Script",
                        "Monitoring",
                        "Linux Server"
                    ]
                }
            ]
        },


        // =========================================
        // MOBILE DEVELOPMENT
        // =========================================

        "React Native": {
            description:
                "Build cross-platform mobile applications using React Native.",

            steps: [
                {
                    title: "React Native Fundamentals",
                    topics: [
                        "Setup",
                        "Components",
                        "JSX",
                        "Props",
                        "State"
                    ]
                },
                {
                    title: "Mobile UI",
                    topics: [
                        "Views",
                        "Text",
                        "Images",
                        "Styles",
                        "Lists"
                    ]
                },
                {
                    title: "Navigation & APIs",
                    topics: [
                        "Navigation",
                        "Forms",
                        "API Calls",
                        "AsyncStorage",
                        "Authentication"
                    ]
                },
                {
                    title: "Native Features",
                    topics: [
                        "Permissions",
                        "Camera",
                        "Location",
                        "Notifications",
                        "Device APIs"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Weather App",
                        "Chat App",
                        "Expense Tracker",
                        "Social App",
                        "Mobile Dashboard"
                    ]
                }
            ]
        },


        "Android Development": {
            description:
                "Learn Android development and build modern mobile applications.",

            steps: [
                {
                    title: "Android Fundamentals",
                    topics: [
                        "Android Studio",
                        "Activities",
                        "Layouts",
                        "Views",
                        "Resources"
                    ]
                },
                {
                    title: "UI Development",
                    topics: [
                        "Layouts",
                        "Buttons",
                        "Lists",
                        "RecyclerView",
                        "User Input"
                    ]
                },
                {
                    title: "Data & APIs",
                    topics: [
                        "Networking",
                        "REST APIs",
                        "JSON",
                        "Local Storage",
                        "Databases"
                    ]
                },
                {
                    title: "Advanced Android",
                    topics: [
                        "Navigation",
                        "Architecture",
                        "Background Tasks",
                        "Notifications",
                        "Permissions"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Weather App",
                        "Notes App",
                        "Expense Tracker",
                        "Social App",
                        "E-commerce App"
                    ]
                }
            ]
        },


        "iOS Development": {
            description:
                "Learn the fundamentals of iOS application development.",

            steps: [
                {
                    title: "Swift Fundamentals",
                    topics: [
                        "Variables",
                        "Types",
                        "Functions",
                        "Conditions",
                        "Loops"
                    ]
                },
                {
                    title: "SwiftUI",
                    topics: [
                        "Views",
                        "Layouts",
                        "State",
                        "Navigation",
                        "Forms"
                    ]
                },
                {
                    title: "Data & APIs",
                    topics: [
                        "Networking",
                        "JSON",
                        "REST APIs",
                        "Local Storage",
                        "Persistence"
                    ]
                },
                {
                    title: "Advanced iOS",
                    topics: [
                        "Architecture",
                        "Notifications",
                        "Permissions",
                        "Concurrency",
                        "App Lifecycle"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Weather App",
                        "Notes App",
                        "Finance App",
                        "Productivity App",
                        "Social App"
                    ]
                }
            ]
        },


        "Flutter": {
            description:
                "Build cross-platform applications using Flutter and Dart.",

            steps: [
                {
                    title: "Dart Fundamentals",
                    topics: [
                        "Variables",
                        "Functions",
                        "Classes",
                        "Collections",
                        "Async Programming"
                    ]
                },
                {
                    title: "Flutter Fundamentals",
                    topics: [
                        "Widgets",
                        "Layouts",
                        "Stateless Widgets",
                        "Stateful Widgets",
                        "Themes"
                    ]
                },
                {
                    title: "State & Navigation",
                    topics: [
                        "State Management",
                        "Navigation",
                        "Forms",
                        "Validation",
                        "Lists"
                    ]
                },
                {
                    title: "APIs & Storage",
                    topics: [
                        "REST APIs",
                        "JSON",
                        "Local Storage",
                        "Authentication",
                        "Error Handling"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Weather App",
                        "Expense Tracker",
                        "E-commerce App",
                        "Chat App",
                        "Mobile Dashboard"
                    ]
                }
            ]
        },


        // =========================================
        // SPECIALIZED SKILLS
        // =========================================

        "System Design": {
            description:
                "Learn how to design scalable and reliable software systems.",

            steps: [
                {
                    title: "System Design Fundamentals",
                    topics: [
                        "Scalability",
                        "Availability",
                        "Reliability",
                        "Latency",
                        "Throughput"
                    ]
                },
                {
                    title: "Core Components",
                    topics: [
                        "Load Balancers",
                        "Caching",
                        "Databases",
                        "Queues",
                        "CDNs"
                    ]
                },
                {
                    title: "Distributed Systems",
                    topics: [
                        "Microservices",
                        "Replication",
                        "Partitioning",
                        "Consistency",
                        "Fault Tolerance"
                    ]
                },
                {
                    title: "Architecture",
                    topics: [
                        "API Design",
                        "Database Design",
                        "Event Driven Systems",
                        "Security",
                        "Monitoring"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "URL Shortener",
                        "Chat System",
                        "Video Platform",
                        "Ride Sharing System",
                        "Social Platform"
                    ]
                }
            ]
        },


        "Blockchain": {
            description:
                "Understand blockchain technology and decentralized applications.",

            steps: [
                {
                    title: "Blockchain Fundamentals",
                    topics: [
                        "Blockchain Concepts",
                        "Blocks",
                        "Transactions",
                        "Consensus",
                        "Cryptography"
                    ]
                },
                {
                    title: "Cryptocurrency",
                    topics: [
                        "Digital Assets",
                        "Wallets",
                        "Transactions",
                        "Mining",
                        "Networks"
                    ]
                },
                {
                    title: "Smart Contracts",
                    topics: [
                        "Ethereum",
                        "Solidity",
                        "Contracts",
                        "Gas",
                        "Testing"
                    ]
                },
                {
                    title: "DApps",
                    topics: [
                        "Web3",
                        "Wallet Integration",
                        "Blockchain APIs",
                        "Frontend Integration",
                        "Security"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Token Project",
                        "Smart Contract",
                        "Voting DApp",
                        "NFT App",
                        "Blockchain Application"
                    ]
                }
            ]
        },


        "Cyber Security": {
            description:
                "Build foundational cybersecurity skills for protecting applications and systems.",

            steps: [
                {
                    title: "Security Fundamentals",
                    topics: [
                        "CIA Triad",
                        "Threats",
                        "Vulnerabilities",
                        "Risk",
                        "Security Principles"
                    ]
                },
                {
                    title: "Network Security",
                    topics: [
                        "TCP/IP",
                        "Firewalls",
                        "VPN",
                        "DNS Security",
                        "Network Monitoring"
                    ]
                },
                {
                    title: "Web Security",
                    topics: [
                        "Authentication",
                        "Authorization",
                        "OWASP",
                        "Input Validation",
                        "Secure APIs"
                    ]
                },
                {
                    title: "Security Tools",
                    topics: [
                        "Linux",
                        "Logs",
                        "Scanning",
                        "Monitoring",
                        "Security Testing"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Secure API",
                        "Security Audit",
                        "Authentication System",
                        "Security Monitoring",
                        "Security Lab"
                    ]
                }
            ]
        },


        "Git & GitHub": {
            description:
                "Master version control and collaborative development with Git and GitHub.",

            steps: [
                {
                    title: "Git Fundamentals",
                    topics: [
                        "Repositories",
                        "Commits",
                        "Branches",
                        "Working Tree",
                        "Git Status"
                    ]
                },
                {
                    title: "Git Workflow",
                    topics: [
                        "Add",
                        "Commit",
                        "Push",
                        "Pull",
                        "Merge"
                    ]
                },
                {
                    title: "GitHub",
                    topics: [
                        "Repositories",
                        "Pull Requests",
                        "Issues",
                        "Code Review",
                        "README"
                    ]
                },
                {
                    title: "Advanced Git",
                    topics: [
                        "Rebase",
                        "Cherry Pick",
                        "Stash",
                        "Tags",
                        "Conflict Resolution"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Portfolio Repository",
                        "Team Repository",
                        "Open Source Contribution",
                        "CI/CD Repository",
                        "Git Workflow"
                    ]
                }
            ]
        },


        "Software Architecture": {
            description:
                "Learn how to structure software systems for maintainability and scalability.",

            steps: [
                {
                    title: "Architecture Fundamentals",
                    topics: [
                        "Architecture Principles",
                        "Modularity",
                        "Separation of Concerns",
                        "Coupling",
                        "Cohesion"
                    ]
                },
                {
                    title: "Architectural Patterns",
                    topics: [
                        "Layered Architecture",
                        "MVC",
                        "Clean Architecture",
                        "Hexagonal Architecture",
                        "Microservices"
                    ]
                },
                {
                    title: "Design Principles",
                    topics: [
                        "SOLID",
                        "DRY",
                        "KISS",
                        "Dependency Injection",
                        "Interfaces"
                    ]
                },
                {
                    title: "Scalable Systems",
                    topics: [
                        "Caching",
                        "Queues",
                        "Databases",
                        "Load Balancing",
                        "Monitoring"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "E-commerce Architecture",
                        "Learning Platform",
                        "Finance System",
                        "Distributed Application",
                        "SaaS Architecture"
                    ]
                }
            ]
        },


        "Testing": {
            description:
                "Learn software testing practices for reliable applications.",

            steps: [
                {
                    title: "Testing Fundamentals",
                    topics: [
                        "Why Testing",
                        "Test Cases",
                        "Test Scenarios",
                        "Bug Reports",
                        "Testing Lifecycle"
                    ]
                },
                {
                    title: "Unit Testing",
                    topics: [
                        "Unit Tests",
                        "Assertions",
                        "Mocks",
                        "Stubs",
                        "Test Coverage"
                    ]
                },
                {
                    title: "Integration Testing",
                    topics: [
                        "API Testing",
                        "Database Testing",
                        "Integration Tests",
                        "Test Data",
                        "Environment Setup"
                    ]
                },
                {
                    title: "End-to-End Testing",
                    topics: [
                        "Browser Testing",
                        "User Flows",
                        "Automation",
                        "Regression Testing",
                        "Performance Testing"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Web App Tests",
                        "REST API Tests",
                        "Automated Test Suite",
                        "CI Testing",
                        "E2E Project"
                    ]
                }
            ]
        },


        // =========================================
        // DATABASES
        // =========================================

        "MongoDB": {
            description:
                "Learn MongoDB from fundamentals to real-world application development.",

            steps: [
                {
                    title: "MongoDB Fundamentals",
                    topics: [
                        "NoSQL Concepts",
                        "Databases",
                        "Collections",
                        "Documents",
                        "MongoDB Compass"
                    ]
                },
                {
                    title: "CRUD Operations",
                    topics: [
                        "Insert Documents",
                        "Find Documents",
                        "Update Documents",
                        "Delete Documents",
                        "Query Operators"
                    ]
                },
                {
                    title: "Advanced MongoDB",
                    topics: [
                        "Indexes",
                        "Aggregation",
                        "Sorting",
                        "Filtering",
                        "Data Modeling"
                    ]
                },
                {
                    title: "MongoDB with Node.js",
                    topics: [
                        "Mongoose",
                        "Schemas",
                        "Models",
                        "CRUD APIs",
                        "MongoDB Connection"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "User Authentication",
                        "Quiz Database",
                        "Finance Tracker",
                        "Blog Backend",
                        "REST API"
                    ]
                }
            ]
        },


        "MySQL": {
            description:
                "Master MySQL from database fundamentals to advanced SQL.",

            steps: [
                {
                    title: "MySQL Fundamentals",
                    topics: [
                        "Databases",
                        "Tables",
                        "Rows & Columns",
                        "Data Types",
                        "Primary & Foreign Keys"
                    ]
                },
                {
                    title: "SQL Queries",
                    topics: [
                        "SELECT",
                        "INSERT",
                        "UPDATE",
                        "DELETE",
                        "WHERE & ORDER BY"
                    ]
                },
                {
                    title: "Advanced SQL",
                    topics: [
                        "JOINs",
                        "GROUP BY",
                        "HAVING",
                        "Subqueries",
                        "Aggregate Functions"
                    ]
                },
                {
                    title: "Database Design",
                    topics: [
                        "Normalization",
                        "Relationships",
                        "Constraints",
                        "Indexes",
                        "ER Diagrams"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Student Database",
                        "Employee System",
                        "E-commerce Database",
                        "Finance Database",
                        "Backend Database"
                    ]
                }
            ]
        },


        "PostgreSQL": {
            description:
                "Learn PostgreSQL for robust relational database development.",

            steps: [
                {
                    title: "PostgreSQL Fundamentals",
                    topics: [
                        "Databases",
                        "Tables",
                        "Data Types",
                        "Primary Keys",
                        "Foreign Keys"
                    ]
                },
                {
                    title: "SQL Queries",
                    topics: [
                        "SELECT",
                        "INSERT",
                        "UPDATE",
                        "DELETE",
                        "Filtering & Sorting"
                    ]
                },
                {
                    title: "Advanced SQL",
                    topics: [
                        "JOINs",
                        "GROUP BY",
                        "HAVING",
                        "Subqueries",
                        "Window Functions"
                    ]
                },
                {
                    title: "PostgreSQL Features",
                    topics: [
                        "Indexes",
                        "Views",
                        "Transactions",
                        "Constraints",
                        "JSON & JSONB"
                    ]
                },
                {
                    title: "Projects",
                    topics: [
                        "Student Database",
                        "Finance Database",
                        "REST API Database",
                        "Analytics Database",
                        "Backend Project"
                    ]
                }
            ]
        }

    };


    // =========================================
    // POPULATE CATEGORY DROPDOWN
    // =========================================

    Object.keys(roadmapData).forEach(category => {

        const option =
            document.createElement("option");

        option.value = category;
        option.textContent = category;

        categorySelect.appendChild(option);
    });


    // =========================================
    // CATEGORY CHANGE
    // =========================================

    categorySelect.addEventListener("change", () => {

        const selectedCategory =
            categorySelect.value;

        skillSelect.innerHTML = `
            <option value="">
                Select a skill...
            </option>
        `;

        skillSelect.disabled = true;

        generateBtn.disabled = true;

        roadmapContent.style.display = "none";


        if (!selectedCategory) {
            return;
        }


        const skills =
            roadmapData[selectedCategory];


        skills.forEach(skill => {

            const option =
                document.createElement("option");

            option.value = skill;

            option.textContent = skill;

            skillSelect.appendChild(option);
        });


        skillSelect.disabled = false;
    });


    // =========================================
    // SKILL CHANGE
    // =========================================

    skillSelect.addEventListener("change", () => {

        generateBtn.disabled =
            !skillSelect.value;
    });


    // =========================================
    // GENERATE ROADMAP
    // =========================================

    generateBtn.addEventListener("click", () => {

        const skill =
            skillSelect.value;


        if (!skill) {
            return;
        }


        renderRoadmap(skill);

    });


    // =========================================
    // RENDER ROADMAP
    // =========================================

    function renderRoadmap(skill) {

        const roadmap =
            skillRoadmaps[skill];


        if (!roadmap) {
            return;
        }


        const storageKey =
            `skillsync-progress-${skill}`;


        let completedTopics =
            JSON.parse(
                localStorage.getItem(storageKey) || "[]"
            );


        const allTopics =
            roadmap.steps.flatMap(
                step => step.topics
            );


        const totalTopics =
            allTopics.length;


        function calculateProgress() {

            if (totalTopics === 0) {
                return 0;
            }


            return Math.round(
                (completedTopics.length /
                    totalTopics) * 100
            );
        }


        function render() {

            const overallProgress =
                calculateProgress();


            const stepsHTML =
                roadmap.steps.map(
                    (step, index) => {

                        const completedInStep =
                            step.topics.filter(
                                topic =>
                                    completedTopics.includes(
                                        topic
                                    )
                            ).length;


                        const totalInStep =
                            step.topics.length;


                        const stepProgress =
                            totalInStep === 0
                                ? 0
                                : Math.round(
                                    (completedInStep /
                                        totalInStep) * 100
                                );


                        return `

                            <div class="roadmap-step">

                                <span>
                                    ${index + 1}
                                </span>


                                <div style="width:100%;">

                                    <h3>
                                        ${step.title}
                                    </h3>


                                    <div class="topics-list">

                                        ${step.topics
                                            .map(topic => {

                                                const checked =
                                                    completedTopics.includes(
                                                        topic
                                                    );


                                                return `

                                                    <label
                                                        class="
                                                            topic-item
                                                            ${checked
                                                                ? "completed"
                                                                : ""}
                                                        "
                                                    >

                                                        <input
                                                            type="checkbox"
                                                            data-topic="${topic.replace(
                                                                /"/g,
                                                                "&quot;"
                                                            )}"
                                                            ${checked
                                                                ? "checked"
                                                                : ""}
                                                        >

                                                        <span>
                                                            ${topic}
                                                        </span>

                                                    </label>

                                                `;

                                            })
                                            .join("")}

                                    </div>


                                    <div class="phase-progress">

                                        <div
                                            class="
                                                phase-progress-text
                                            "
                                        >

                                            <span>
                                                Step Progress
                                            </span>

                                            <span>
                                                ${completedInStep}/${totalInStep}
                                                (${stepProgress}%)
                                            </span>

                                        </div>


                                        <div
                                            class="
                                                phase-progress-bar
                                            "
                                        >

                                            <div
                                                class="
                                                    phase-progress-fill
                                                "
                                                style="
                                                    width:
                                                    ${stepProgress}%;
                                                "
                                            ></div>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        `;

                    }
                ).join("");


            roadmapContent.innerHTML = `

                <div class="roadmap-card">


                    <!-- OVERALL PROGRESS -->

                    <div class="roadmap-progress">

                        <div
                            class="
                                roadmap-progress-header
                            "
                        >

                            <span
                                class="
                                    roadmap-progress-title
                                "
                            >
                                ${skill} Learning Progress
                            </span>


                            <span
                                class="
                                    roadmap-progress-percentage
                                "
                            >
                                ${overallProgress}%
                            </span>

                        </div>


                        <div
                            class="
                                roadmap-progress-bar
                            "
                        >

                            <div
                                class="
                                    roadmap-progress-fill
                                "
                                style="
                                    width:
                                    ${overallProgress}%;
                                "
                            ></div>

                        </div>


                        <p style="margin-top:10px;">

                            ${completedTopics.length}
                            of
                            ${totalTopics}
                            topics completed

                        </p>

                    </div>


                    <!-- ROADMAP TITLE -->

                    <h2>
                        ${skill} Learning Roadmap
                    </h2>


                    <p>
                        ${roadmap.description}
                    </p>


                    <!-- LEARNING STEPS -->

                    <div class="learning-path">

                        ${stepsHTML}

                    </div>


                </div>

            `;


            // =====================================
            // CHECKBOX EVENTS
            // =====================================

            const checkboxes =
                roadmapContent.querySelectorAll(
                    'input[type="checkbox"]'
                );


            checkboxes.forEach(
                checkbox => {

                    checkbox.addEventListener(
                        "change",
                        () => {

                            const topic =
                                checkbox.dataset.topic;


                            if (checkbox.checked) {

                                if (
                                    !completedTopics.includes(
                                        topic
                                    )
                                ) {

                                    completedTopics.push(
                                        topic
                                    );

                                }

                            } else {

                                completedTopics =
                                    completedTopics.filter(
                                        item =>
                                            item !== topic
                                    );

                            }


                            // Save progress

                            localStorage.setItem(
                                storageKey,
                                JSON.stringify(
                                    completedTopics
                                )
                            );


                            // Update roadmap

                            render();

                        }
                    );

                }
            );

        }


        render();


        roadmapContent.style.display =
            "block";


        roadmapContent.scrollIntoView({
            behavior: "smooth"
        });

    }


    // =========================================
    // CATEGORY CARD CLICK
    // =========================================

    document
        .querySelectorAll(".category-card")
        .forEach(card => {

            card.addEventListener(
                "click",
                () => {

                    const category =
                        card.dataset.category;


                    if (!category) {
                        return;
                    }


                    categorySelect.value =
                        category;


                    categorySelect.dispatchEvent(
                        new Event("change")
                    );


                    const quickAccess =
                        document.getElementById(
                            "quickAccess"
                        );


                    const skillSelector =
                        document.querySelector(
                            ".skill-selector"
                        );


                    if (quickAccess) {
                        quickAccess.style.display =
                            "none";
                    }


                    if (skillSelector) {
                        skillSelector.scrollIntoView({
                            behavior: "smooth"
                        });
                    }

                }
            );

        });

});