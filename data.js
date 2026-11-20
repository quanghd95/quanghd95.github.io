const cvData = {
    "profile": {
        "name": "Hà Đức Quảng",
        "title": "Senior Ruby on Rails & DevOps Engineer",
        "email": "",
        "phone": "",
        "location": "Hanoi, Vietnam",
        "linkedin": "linkedin.com/in/haducquang",
        "linkedin_url": "https://www.linkedin.com/in/haducquang/",
        "dob": "Aug 1995",
        "status": "Open to Work"
    },
    "summary": "<strong>Senior Ruby on Rails & DevOps Engineer</strong> with <strong>7+ years of experience</strong> designing and operating high-concurrency SaaS backends, <strong>AWS / OCI Kubernetes</strong> infrastructure, and Industrial IoT systems. <strong>AWS Certified Solutions Architect – Professional</strong>. Proven track record in zero-downtime cloud migrations (99.95% availability, up to 70% cost reduction), FluxCD GitOps, Cilium eBPF observability, and automated CI/CD pipelines.",
    "skills": [
        {
            "category": "Languages & Backend",
            "items": "<strong>Ruby</strong>, <strong>Ruby on Rails</strong>, Python, SQL, Microservices, Event-Driven Architecture, Sidekiq, RESTful APIs."
        },
        {
            "category": "Cloud & Infrastructure",
            "items": "<strong>AWS</strong> (ECS, Lambda, RDS/Aurora, SQS/SNS, EventBridge, Athena, S3, VPC), <strong>OCI</strong>, Kubernetes (EKS/OKE), <strong>Terraform</strong>, CloudFormation, <strong>FluxCD (GitOps)</strong>, <strong>Cilium eBPF CNI</strong>, Helm, Docker."
        },
        {
            "category": "Databases & Caching",
            "items": "<strong>PostgreSQL</strong> (HA, PostGIS), <strong>Redis</strong> (State/Cache Isolation, ElastiCache), InfluxDB."
        },
        {
            "category": "Observability & DevOps",
            "items": "<strong>VictoriaMetrics</strong>, <strong>Grafana</strong>, <strong>Loki</strong>, Prometheus, RSpec (≥90% coverage), CI/CD (GitHub Actions), Zero-Downtime Deployment."
        },
        {
            "category": "Mobile, IoT & AI Tooling",
            "items": "<strong>Flutter</strong> (Dart, Clean Architecture, BLoC), Mosquitto MQTT (TLS/SSL), BLE/SoftAP provisioning, Multi-Agent AI Workflows & LLM Integration."
        }
    ],
    "experience": [
        {
            "title": "Founder & Lead Systems Architect",
            "company": "IoT-SuperBox.com",
            "date": "Mar 2024 – Present",
            "details": [
                "Architected a multi-tenant <strong>Ruby on Rails 7.1</strong> SaaS backend (59 Models, 96 Service Objects, 58 DB Tables) backed by 218 RSpec test suites achieving ≥90% coverage.",
                "Engineered a cross-platform <strong>Flutter Mobile App</strong> using Clean Architecture and BLoC state management for BLE/SoftAP hardware provisioning.",
                "Designed and automated a production <strong>Kubernetes cluster on OCI</strong> powered by <strong>FluxCD GitOps</strong>, <strong>Cilium eBPF CNI</strong>, 3-layer Terraform IaC, high-availability <strong>VictoriaMetrics, Grafana & Loki</strong> observability stack, and Dual Redis State/Cache isolation.",
                "Implemented multi-agent AI engineering workflows to automate RSpec test synthesis, schema verification, and bilingual documentation maintenance (48 ADRs, 262 technical docs)."
            ]
        },
        {
            "title": "Senior Ruby on Rails & Cloud Engineer",
            "company": "VTI Group",
            "date": "Apr 2020 – Mar 2024",
            "details": [
                "Led migration of mission-critical Rails applications from VMware on-premise to <strong>AWS Cloud</strong>, maintaining 99.95% availability.",
                "Designed secure AWS multi-account architecture, VPC, VPN, and Direct Connect connectivity.",
                "Migrated legacy databases to <strong>Amazon RDS / Aurora PostgreSQL</strong> with zero cutover downtime or data loss.",
                "Automated multi-environment infrastructure provisioning (Dev/Staging/Prod) using 3-layer <strong>Terraform & CloudFormation</strong>.",
                "Optimized EC2 auto-scaling and instance rightsizing, saving 25% on monthly cloud computing expenditure."
            ]
        },
        {
            "title": "Ruby on Rails Developer",
            "company": "Sun* Inc.",
            "date": "Aug 2018 – Apr 2020",
            "details": [
                "Developed scalable web applications and microservices using <strong>Ruby on Rails</strong> for Japanese enterprise clients.",
                "Containerized applications using <strong>Docker</strong> and managed deployments on AWS ECS.",
                "Optimized complex PostgreSQL database queries and indexes, improving overall API responsiveness by 40%.",
                "Practiced Agile/Scrum with rigorous code review processes and automated RSpec unit testing."
            ]
        }
    ],
    "projects": [
        {
            "title": "Real-Time User Geolocation & Spatial Analytics Platform (AWS)",
            "tech": "Ruby on Rails, PostgreSQL (PostGIS), Amazon Athena, Sidekiq, AWS S3, AWS ECS, Terraform",
            "details": [
                "Architected a spatial analytics engine on <strong>Ruby on Rails</strong> and <strong>PostgreSQL (PostGIS)</strong> to process high-frequency user location streams, powering interactive heatmaps, movement trajectories, and zone alerts.",
                "Integrated <strong>Amazon Athena</strong> and <strong>AWS S3</strong> to execute serverless SQL queries over historical location archives, reducing primary database storage costs.",
                "Utilized <strong>Sidekiq</strong> for asynchronous background location processing, geofencing calculations, and automated spatial event triggers."
            ]
        },
        {
            "title": "Event-Driven Background Processing Migration",
            "tech": "AWS Lambda, Amazon SQS, Amazon SNS, EventBridge, Terraform",
            "details": [
                "Re-architected legacy polling background jobs into a high-throughput <strong>Event-Driven Architecture</strong> via AWS Lambda, SQS, and EventBridge.",
                "Decoupled microservices communication via SNS pub/sub channels, improving system scalability and fault tolerance."
            ]
        },
        {
            "title": "Enterprise Datacenter to AWS Cloud Migration",
            "tech": "AWS (MGN, DMS), Terraform, EC2 Spot Instances, ElastiCache Redis",
            "details": [
                "Architected a stateless application tier by offloading session data to ElastiCache Redis, enabling dynamic auto-scaling.",
                "Implemented EC2 Spot Instance fleets for batch workloads, reducing server costs by 70% while maintaining high availability."
            ]
        },
        {
            "title": "High-Throughput Serverless Data Pipeline",
            "tech": "AWS Glue, AWS Batch, Amazon EventBridge, PySpark, Amazon S3",
            "details": [
                "Constructed a serverless ETL pipeline using AWS Glue PySpark and AWS Batch to process Terabytes of telemetry data daily.",
                "Automated data enrichment workflows triggered via S3 EventBridge hooks, reducing data processing runtime by 35%."
            ]
        }
    ],
    "certifications": [
        "AWS Certified Solutions Architect – Professional",
        "AWS Certified Solutions Architect – Associate"
    ],
    "education": {
        "degree": "Bachelor of Science",
        "school": "Hanoi University of Science and Technology (HUST)",
        "year": "2013 – 2018"
    }
};

const cvPresets = {
    "rails": {
        "title": "Senior Ruby on Rails Engineer",
        "summary": "<strong>Senior Ruby on Rails Engineer</strong> with <strong>7+ years of experience</strong> building high-concurrency web applications, multi-tenant SaaS backends, and event-driven APIs deployed on <strong>AWS & Kubernetes</strong>. <strong>AWS Certified Solutions Architect – Professional</strong>. Proven track record in modular Rails architecture, <strong>PostgreSQL</strong> query optimization (+40% API responsiveness), <strong>Sidekiq/Redis</strong> background processing, and ≥90% RSpec test coverage."
    },
    "devops": {
        "title": "Senior Software & DevOps Engineer",
        "summary": "<strong>Senior Software & DevOps Engineer</strong> with <strong>7+ years of experience</strong> bridging <strong>Ruby on Rails</strong> backend engineering and production cloud infrastructure (<strong>AWS / OCI Kubernetes</strong>). <strong>AWS Certified Solutions Architect – Professional</strong>. Proven track record in FluxCD GitOps, Cilium eBPF networking, 3-layer Terraform IaC, VictoriaMetrics/Grafana/Loki observability, CI/CD automation (99.95% availability), and up to 70% compute cost reduction."
    },
    "architect": {
        "title": "Cloud Solutions Architect",
        "summary": "<strong>Cloud Solutions Architect</strong> with <strong>7+ years of experience</strong> designing resilient, high-availability distributed systems across <strong>AWS</strong> and <strong>OCI Kubernetes</strong>. <strong>AWS Certified Solutions Architect – Professional</strong>. Proven track record leading zero-downtime enterprise datacenter migrations (99.95% availability), multi-account VPC networking, event-driven serverless pipelines, and up to 70% compute cost optimization."
    }
};
