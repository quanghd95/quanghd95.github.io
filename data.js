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
    "summary": "<strong>Senior Ruby on Rails & DevOps Engineer</strong> with <strong>8+ years of experience</strong> building multi-tenant SaaS backends and operating production infrastructure on AWS and OCI. Led the migration of Rails applications from an on-premises environment to AWS, maintaining 99.95% availability during the migration. Experienced in GitHub Actions CI/CD, Terraform, and FluxCD GitOps. <strong>AWS Certified Solutions Architect – Professional</strong>.",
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
            "category": "CI/CD & Security",
            "items": "<strong>GitHub Actions</strong>, SAST, dependency scanning (SCA), secret detection, container image scanning."
        },
        {
            "category": "Databases & Caching",
            "items": "<strong>PostgreSQL</strong> (HA, PostGIS), <strong>Redis</strong> (State/Cache Isolation, ElastiCache), InfluxDB."
        },
        {
            "category": "Observability & Reliability",
            "items": "<strong>VictoriaMetrics</strong>, <strong>Grafana</strong>, <strong>Loki</strong>, Prometheus, Zero-Downtime Deployment."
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
                "Provisioned a production <strong>Kubernetes cluster on OCI</strong> with Terraform and automated application deployments with <strong>FluxCD GitOps</strong>. Used Cilium for networking and VictoriaMetrics, Grafana, and Loki for monitoring and logging.",
                "Designed a multi-tenant <strong>Ruby on Rails</strong> backend for an IoT SaaS platform and isolated application state from caching with separate Redis instances. Achieved at least 90% test coverage with RSpec.",
                "Built <strong>multi-agent AI workflows</strong> to generate RSpec tests, verify database schemas, and maintain bilingual documentation covering 48 architecture decision records and 262 technical documents.",
                "Built a cross-platform <strong>Flutter app</strong> that provisions IoT devices over Bluetooth Low Energy (BLE) or Wi-Fi SoftAP."
            ]
        },
        {
            "title": "Senior Ruby on Rails & Cloud Engineer",
            "company": "VTI Group",
            "date": "Apr 2020 – Mar 2024",
            "details": [
                "Led the migration of mission-critical Rails applications from an on-premises VMware environment to <strong>AWS</strong>, maintaining 99.95% availability during the migration.",
                "Migrated legacy databases to <strong>Amazon RDS / Aurora PostgreSQL</strong> with no downtime or data loss during cutover.",
                "Automated infrastructure provisioning across development, staging, and production with <strong>Terraform and CloudFormation</strong>.",
                "Provided <strong>on-call support</strong> for production AWS workloads, monitored service health, and investigated alerts.",
                "Tuned EC2 Auto Scaling and rightsized instances, reducing monthly cloud compute costs by 25%."
            ]
        },
        {
            "title": "Ruby on Rails Developer",
            "company": "Sun* Inc.",
            "date": "Aug 2018 – Apr 2020",
            "details": [
                "Developed scalable web applications and microservices using <strong>Ruby on Rails</strong> for Japanese enterprise clients.",
                "Containerized applications with <strong>Docker</strong> and managed deployments on Amazon ECS.",
                "Optimized complex PostgreSQL database queries and indexes, improving overall API responsiveness by 40%.",
                "Practiced Agile/Scrum with rigorous code review processes and automated RSpec unit testing."
            ]
        }
    ],
    "projects": [
        {
            "title": "Real-Time User Geolocation & Spatial Analytics Platform (AWS)",
            "tech": "Ruby on Rails, PostgreSQL (PostGIS), Amazon Athena, Sidekiq, Amazon S3, Amazon ECS, Terraform",
            "details": [
                "Architected a spatial analytics engine on <strong>Ruby on Rails</strong> and <strong>PostgreSQL (PostGIS)</strong> to process high-frequency user location streams, powering interactive heatmaps, movement trajectories, and zone alerts.",
                "Used <strong>Amazon Athena</strong> to query historical location data archived in <strong>Amazon S3</strong>, reducing primary database storage costs.",
                "Used <strong>Sidekiq</strong> to process location data asynchronously, run geofencing calculations, and trigger spatial events."
            ]
        },
        {
            "title": "Event-Driven Background Processing Migration",
            "tech": "AWS Lambda, AWS Batch, Amazon SQS, Amazon SNS, Amazon EventBridge",
            "details": [
                "Replaced polling-based background jobs with a high-throughput <strong>event-driven architecture</strong> using AWS Lambda, AWS Batch, Amazon SQS, and Amazon EventBridge.",
                "Decoupled microservices using Amazon SNS topics, improving scalability and fault tolerance."
            ]
        },
        {
            "title": "Enterprise Data Center Migration to AWS",
            "tech": "AWS (MGN, DMS), Terraform, EC2 Spot Instances, ElastiCache Redis",
            "details": [
                "Moved session data to ElastiCache Redis, making the application tier stateless and enabling automatic scaling.",
                "Moved batch workloads and stateless services to EC2 Spot Instances, reducing compute costs for those workloads by 70%."
            ]
        },
        {
            "title": "High-Throughput Serverless Data Pipeline",
            "tech": "AWS Glue, Amazon EventBridge, Amazon S3",
            "details": [
                "Built a serverless ETL pipeline with AWS Glue to process terabytes of data daily.",
                "Used Amazon EventBridge events to trigger automated data enrichment, reducing data processing runtime by 35%."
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
        "summary": "<strong>Senior Ruby on Rails Engineer</strong> with <strong>8+ years of experience</strong> building web applications, multi-tenant SaaS backends, and event-driven systems. Optimized <strong>PostgreSQL</strong> queries and indexes, built asynchronous jobs with <strong>Sidekiq</strong>, and achieved at least 90% RSpec test coverage on a multi-tenant Rails backend. Deployed applications on AWS and Kubernetes. <strong>AWS Certified Solutions Architect – Professional</strong>."
    },
    "devops": {
        "title": "Senior Software & DevOps Engineer",
        "summary": "<strong>Senior Software & DevOps Engineer</strong> with <strong>8+ years of experience</strong> in Rails backend engineering and production infrastructure on AWS and OCI. Uses Terraform for infrastructure provisioning, GitHub Actions for CI/CD, and FluxCD for GitOps deployments. Maintained 99.95% availability while leading an AWS migration. Reduced compute costs for batch workloads and stateless services by 70% with EC2 Spot Instances. <strong>AWS Certified Solutions Architect – Professional</strong>."
    },
    "devsecops": {
        "title": "DevSecOps Engineer",
        "summary": "<strong>DevSecOps Engineer</strong> with <strong>8+ years of experience in software and cloud engineering</strong>, including production infrastructure on AWS and OCI. Uses GitHub Actions for CI/CD, Terraform for infrastructure provisioning, and FluxCD for GitOps deployments. <strong>CI/CD security</strong> skills include static analysis, dependency scanning, secret detection, and container image scanning."
    },
    "architect": {
        "title": "Cloud Solutions Architect",
        "summary": "<strong>Cloud Solutions Architect</strong> with <strong>8+ years of experience</strong> in software and cloud engineering. Designed event-driven systems on AWS using Lambda, SQS, and EventBridge. Maintained 99.95% availability while leading an enterprise application migration to AWS. Migrated legacy databases with no downtime or data loss during cutover. <strong>AWS Certified Solutions Architect – Professional</strong>."
    }
};
