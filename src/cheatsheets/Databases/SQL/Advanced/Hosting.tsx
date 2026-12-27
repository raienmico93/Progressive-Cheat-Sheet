import { type Components } from "../../../../components/Documentation"

export const SQLHosting: Components[] = [
    {
        title: "SQL Hosting",
        definitions: [
            "SQL Hosting refers to the deployment, management, and operation of SQL database servers on infrastructure ranging from on-premises physical machines to cloud-based virtual instances and fully managed database services.",
            "A service model that provides the necessary hardware, operating system, database software, networking, and operational capabilities (backup, scaling, security) for running SQL databases, either self-managed or fully managed by a third-party provider.",
            "It's like renting a home for your data: you can build and maintain your own house (self-hosted), rent an apartment where the landlord handles maintenance (managed), or use a hotel where everything is taken care of (DBaaS)."
        ],
        lists: [
            // Core Concepts / Features
            {
                title: "SQL Hosting Models",
                definitions: [
                    "SQL Hosting Models describe the different approaches to deploying and managing SQL database servers, ranging from fully self-managed on-premises to fully managed cloud database services.",
                    "A taxonomy of hosting options based on who manages the infrastructure, operating system, database software, and operational tasks. Models include on-premises (self-managed), Infrastructure as a Service (IaaS) with self-managed databases, Platform as a Service (PaaS) with managed databases, and Database as a Service (DBaaS).",
                    "It's like choosing between building your own garage, renting a space where you do maintenance, or hiring a full-service parking company."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Comparison of hosting models (conceptual)",
                                    code: "On-Premises (Self-Managed):\n  - User owns hardware, OS, DB software, and all management.\n  - Full control, highest cost and complexity.\n\nIaaS (e.g., AWS EC2 with self-installed MySQL):\n  - Provider manages physical hardware and virtualization.\n  - User manages OS, DB software, patches, backups, scaling.\n  - More control than PaaS, less than on-prem.\n\nPaaS/DBaaS (e.g., Amazon RDS, Azure SQL Database, Google Cloud SQL):\n  - Provider manages hardware, OS, DB software, backups, patching, scaling.\n  - User manages data, schema, and application queries.\n  - Least operational overhead, some loss of control.",
                                    explanations: [
                                        "The table outlines what each party is responsible for.",
                                        "On-premises gives maximum control but requires significant IT resources.",
                                        "DBaaS abstracts away most administration, enabling focus on data and application logic."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Choosing a model for a startup vs enterprise",
                                codeExamples: [
                                    {
                                        description: "Startup: Use DBaaS to minimize ops",
                                        code: "Scenario: A small team building a web app with limited DevOps capacity.\nChoice: Amazon RDS for PostgreSQL (DBaaS)\nReasoning: No need to manage servers, automated backups, easy scaling.",
                                        explanations: [
                                            "The startup can focus on product development rather than database administration.",
                                            "DBaaS provides built-in high availability and monitoring.",
                                            "Pay-as-you-go aligns with variable costs."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Outcome: Faster time-to-market, reduced operational burden.",
                                    explanations: [
                                        "The team avoids hiring a DBA initially.",
                                        "They can later migrate to self-managed if needed."
                                    ]
                                },
                                explanations: [
                                    "DBaaS is ideal for small teams with limited expertise."
                                ]
                            },
                            {
                                description: "Enterprise: On-premises for compliance",
                                codeExamples: [
                                    {
                                        description: "Scenario: A bank with strict data residency and security requirements.",
                                        code: "Choice: On-premises SQL Server cluster with dedicated DBAs.\nReasoning: Full control over hardware, encryption, and access.",
                                        explanations: [
                                            "The bank can meet regulatory requirements not satisfied by public cloud.",
                                            "They have the resources to manage a complex environment.",
                                            "Customization (e.g., specialized auditing) is possible."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Outcome: High control, but requires significant IT investment.",
                                    explanations: [
                                        "The bank maintains its own data centers and staff.",
                                        "Cost is high but justified by compliance and security."
                                    ]
                                },
                                explanations: [
                                    "On-premises remains relevant for highly regulated industries."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Netflix uses Amazon RDS for some workloads while also running self-managed Cassandra on EC2 for others, demonstrating a hybrid approach.",
                            "Many government agencies deploy on-premises SQL Server due to data sovereignty laws.",
                            "Tech startups commonly use cloud DBaaS like Supabase or Firebase to accelerate development.",
                            "Financial institutions often use private cloud or dedicated hardware to meet PCI DSS requirements."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming DBaaS is always cheaper",
                                codeExamples: [
                                    {
                                        description: "Incorrect: Choosing DBaaS without cost analysis",
                                        code: "A company migrates a high-throughput, always-on database to a managed service without evaluating usage patterns.",
                                        explanations: [
                                            "DBaaS can be more expensive than self-managed at scale due to per-hour costs.",
                                            "Overprovisioning or unnecessary read replicas inflate costs.",
                                            "Reserved instances or careful sizing are needed for cost optimization."
                                        ]
                                    },
                                    {
                                        description: "Corrected: Perform cost modeling and right-sizing",
                                        code: "Use cloud cost calculators, analyze usage, and choose appropriate instance types and commitment plans (e.g., Reserved Instances, Savings Plans).",
                                        explanations: [
                                            "Right-sizing and reserved capacity can significantly reduce costs.",
                                            "Monitor and adjust as needed."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Cost should be evaluated continuously, not just at migration."
                                ]
                            },
                            {
                                description: "Underestimating administrative overhead in IaaS",
                                codeExamples: [
                                    {
                                        description: "Incorrect: Using IaaS without database administration skills",
                                        code: "A small team runs MySQL on EC2 but lacks expertise in backup, patching, and performance tuning.",
                                        explanations: [
                                            "Database may become vulnerable or perform poorly.",
                                            "Team spends excessive time on infrastructure instead of product."
                                        ]
                                    },
                                    {
                                        description: "Corrected: Use DBaaS or hire a DBA",
                                        code: "Switch to Amazon RDS for automated management, or contract a managed database service.",
                                        explanations: [
                                            "Leverage provider expertise to handle routine tasks.",
                                            "Focus on application development."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Match the model to your team's capabilities."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "AWS Database Services - https://aws.amazon.com/products/databases/",
                            "Azure Database Services - https://azure.microsoft.com/en-us/services/#databases",
                            "Google Cloud Database Services - https://cloud.google.com/products/databases"
                        ]
                    }
                ]
            },
            {
                title: "Database as a Service (DBaaS)",
                definitions: [
                    "Database as a Service (DBaaS) is a cloud service model that provides users with access to a database without requiring the setup, management, or maintenance of the underlying infrastructure or database software.",
                    "A managed database offering where the cloud provider is responsible for hardware provisioning, database installation, patching, backups, high availability, and scaling, while the user retains control over data, schema, and queries.",
                    "It's like using a fully serviced apartment: you bring your furniture (data), and the landlord (provider) handles plumbing, electricity, and repairs."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Provisioning an Amazon RDS instance via AWS CLI",
                                    code: "aws rds create-db-instance \\\n    --db-instance-identifier mydbinstance \\\n    --db-instance-class db.t3.micro \\\n    --engine mysql \\\n    --master-username admin \\\n    --master-user-password secretpassword \\\n    --allocated-storage 20",
                                    explanations: [
                                        "`--db-instance-identifier` sets a unique name.",
                                        "`--db-instance-class` determines compute and memory capacity.",
                                        "`--engine` selects the database engine (mysql, postgres, etc.).",
                                        "Credentials are set for initial access.",
                                        "Storage is allocated in GB."
                                    ]
                                },
                                {
                                    description: "Creating an Azure SQL Database via Azure CLI",
                                    code: "az sql db create \\\n    --resource-group myResourceGroup \\\n    --server myServer \\\n    --name myDatabase \\\n    --service-objective S0 \\\n    --edition Standard",
                                    explanations: [
                                        "`--service-objective` defines performance level (e.g., S0 for Standard).",
                                        "The server must already exist.",
                                        "Database is provisioned with default settings."
                                    ]
                                },
                                {
                                    description: "Creating a Google Cloud SQL instance via gcloud",
                                    code: "gcloud sql instances create myinstance \\\n    --database-version=MYSQL_8_0 \\\n    --tier=db-f1-micro \\\n    --region=us-central1",
                                    explanations: [
                                        "`--database-version` specifies the MySQL version.",
                                        "`--tier` defines machine type.",
                                        "`--region` selects geographic location."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Connecting to an Amazon RDS MySQL instance from a local client",
                                codeExamples: [
                                    {
                                        description: "Using mysql client to connect",
                                        code: "mysql -h mydbinstance.abcdefgh.us-east-1.rds.amazonaws.com -P 3306 -u admin -p",
                                        explanations: [
                                            "The hostname is the RDS endpoint provided by AWS.",
                                            "Port 3306 is default for MySQL.",
                                            "User 'admin' and password prompt authenticate.",
                                            "The client must be allowed via security group rules."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Enter password: ********\nWelcome to the MySQL monitor.  Commands end with ; or \\g.\nYour MySQL connection id is 12345",
                                    explanations: [
                                        "Successful connection indicates network and credentials are correct.",
                                        "The user can now execute SQL commands."
                                    ]
                                },
                                explanations: [
                                    "DBaaS databases are accessed like normal databases but via provider-managed endpoints."
                                ]
                            },
                            {
                                description: "Enabling automatic backups on Azure SQL Database",
                                codeExamples: [
                                    {
                                        description: "Using Azure CLI to configure backup retention",
                                        code: "az sql db update \\\n    --resource-group myResourceGroup \\\n    --server myServer \\\n    --name myDatabase \\\n    --backup-storage-redundancy Local \\\n    --retention-days 35",
                                        explanations: [
                                            "Automated backups are enabled by default, but retention can be adjusted.",
                                            "`--retention-days` sets how long backups are kept (up to 35 days for Basic/Standard).",
                                            "Backup storage redundancy (Local, Zone, Geo) determines durability."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Database updated successfully.",
                                    explanations: [
                                        "The backup policy is now configured.",
                                        "Azure will perform automatic full, differential, and log backups."
                                    ]
                                },
                                explanations: [
                                    "DBaaS providers simplify backup management through configuration rather than manual scripts."
                                ]
                            },
                            {
                                description: "Scaling a Google Cloud SQL instance",
                                codeExamples: [
                                    {
                                        description: "Using gcloud to change machine type",
                                        code: "gcloud sql instances patch myinstance \\\n    --tier=db-n1-standard-2",
                                        explanations: [
                                            "The instance is upgraded to a standard machine with 2 vCPUs.",
                                            "Scaling may cause a short downtime or require a restart.",
                                            "Read replicas can be added for horizontal read scaling."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Patching Cloud SQL instance...done.",
                                    explanations: [
                                        "The instance now has more CPU and memory.",
                                        "Performance improves for write-heavy workloads."
                                    ]
                                },
                                explanations: [
                                    "Scaling in DBaaS is often a simple command or console action."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Airbnb uses Amazon RDS for PostgreSQL to manage massive amounts of booking data with high availability.",
                            "Uber migrated from self-managed PostgreSQL to a cloud-based solution for better scalability and disaster recovery.",
                            "Many SaaS applications (e.g., Shopify) use managed databases to focus on product features rather than infrastructure.",
                            "Government agencies increasingly adopt Azure SQL Database for its compliance certifications (FedRAMP, HIPAA)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect instance sizing leading to performance issues",
                                codeExamples: [
                                    {
                                        description: "Incorrect: selecting db.t2.micro for production",
                                        code: "aws rds create-db-instance --db-instance-class db.t2.micro ...",
                                        explanations: [
                                            "The micro instance has limited CPU and memory, causing slow queries and timeouts.",
                                            "Production workloads require appropriate sizing based on benchmarks.",
                                            "Solution: monitor CPU, memory, and connections; upgrade if needed."
                                        ]
                                    },
                                    {
                                        description: "Corrected: right-size using monitoring",
                                        code: "aws rds modify-db-instance --db-instance-identifier mydb --db-instance-class db.m5.large",
                                        explanations: [
                                            "Upgrade to a larger instance class when metrics indicate saturation.",
                                            "Use CloudWatch to track performance."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Regular monitoring and adjustment are necessary."
                                ]
                            },
                            {
                                description: "Forgetting to set up security group rules",
                                codeExamples: [
                                    {
                                        description: "Incorrect: default security group blocks application traffic",
                                        code: "// RDS instance created but security group only allows access from the creator's IP.",
                                        explanations: [
                                            "Application servers cannot connect, causing downtime.",
                                            "Solution: modify security group to allow application server IPs or VPC CIDR."
                                        ]
                                    },
                                    {
                                        description: "Corrected: add inbound rule",
                                        code: "aws ec2 authorize-security-group-ingress --group-id sg-12345 --protocol tcp --port 3306 --cidr 10.0.0.0/16",
                                        explanations: [
                                            "Allows traffic on port 3306 from the entire VPC subnet.",
                                            "Ensure least privilege: restrict to specific IPs if possible."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Network configuration is critical for DBaaS accessibility and security."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Amazon RDS - https://aws.amazon.com/rds/",
                            "Azure SQL Database - https://azure.microsoft.com/en-us/services/sql-database/",
                            "Google Cloud SQL - https://cloud.google.com/sql"
                        ]
                    }
                ]
            },
            {
                title: "Connecting to a Hosted SQL Database",
                definitions: [
                    "Connecting to a hosted SQL database involves establishing a network connection from a client or application to the database server using appropriate credentials, connection strings, and network security configurations.",
                    "The process of configuring and using database drivers, endpoints, ports, and authentication mechanisms to enable communication between application code and a remote SQL database service.",
                    "It's like dialing the right phone number and entering a secret code to talk to your database that lives somewhere else."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Connection string examples for various languages and providers",
                                    code: "MySQL (Node.js mysql2):\n  mysql://user:password@host:3306/database\n\nPostgreSQL (Python psycopg2):\n  host=hostname port=5432 dbname=mydb user=myuser password=mypassword sslmode=require\n\nSQL Server (C# SqlConnection):\n  Server=hostname,1433;Database=mydb;User Id=myuser;Password=mypassword;Encrypt=True;\n\nGeneric JDBC (Java):\n  jdbc:mysql://host:3306/mydb?user=myuser&password=mypassword&useSSL=true",
                                    explanations: [
                                        "Connection strings contain protocol, host, port, database name, credentials, and optional parameters.",
                                        "SSL/TLS should always be enabled for remote connections.",
                                        "Environment variables are recommended for storing secrets."
                                    ]
                                },
                                {
                                    description: "Configuring network access (AWS Security Group example)",
                                    code: "aws ec2 authorize-security-group-ingress \\\n    --group-id sg-123456 \\\n    --protocol tcp \\\n    --port 5432 \\\n    --cidr 203.0.113.0/24",
                                    explanations: [
                                        "Opens port 5432 (PostgreSQL) to a specific IP range.",
                                        "Without this rule, the database is unreachable.",
                                        "For application servers in the same VPC, use the VPC CIDR."
                                    ]
                                },
                                {
                                    description: "Testing connection with psql (PostgreSQL)",
                                    code: "psql \"host=mydb.abcdef.us-east-1.rds.amazonaws.com port=5432 dbname=mydb user=admin sslmode=require\"",
                                    explanations: [
                                        "psql uses a connection string or separate options.",
                                        "`sslmode=require` ensures encrypted connection.",
                                        "The command opens an interactive SQL shell upon success."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Connecting to Amazon RDS PostgreSQL from a Python application",
                                codeExamples: [
                                    {
                                        description: "Using psycopg2 with SSL",
                                        code: "import psycopg2\nimport os\n\nconn = psycopg2.connect(\n    host=os.environ.get('DB_HOST'),\n    port=os.environ.get('DB_PORT', 5432),\n    dbname=os.environ.get('DB_NAME'),\n    user=os.environ.get('DB_USER'),\n    password=os.environ.get('DB_PASSWORD'),\n    sslmode='require'\n)\ncur = conn.cursor()\ncur.execute('SELECT version()')\nprint(cur.fetchone())\ncur.close()\nconn.close()",
                                        explanations: [
                                            "Environment variables keep credentials out of source code.",
                                            "sslmode='require' ensures encryption.",
                                            "The query tests the connection and returns the PostgreSQL version."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "('PostgreSQL 13.7 on x86_64-pc-linux-gnu, compiled by gcc, 64-bit',)",
                                    explanations: [
                                        "The version string confirms a successful connection and query.",
                                        "If connection fails, an exception is raised with details."
                                    ]
                                },
                                explanations: [
                                    "Proper connection handling is critical for reliable application operation."
                                ]
                            },
                            {
                                description: "Using SSH tunnel to connect to a private database",
                                codeExamples: [
                                    {
                                        description: "SSH tunnel command then connect via localhost",
                                        code: "ssh -L 5432:db-private.internal:5432 user@bastion-host.com\n\n# In another terminal\npsql -h localhost -p 5432 -U myuser -d mydb",
                                        explanations: [
                                            "The SSH command creates a tunnel from local port 5432 to the database's private endpoint via a bastion host.",
                                            "The psql command connects to localhost, which forwards to the database.",
                                            "This allows secure access without exposing the database publicly."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "psql (13.7)\nType \"help\" for help.\n\nmydb=>",
                                    explanations: [
                                        "Connection established through the tunnel.",
                                        "The user can now execute SQL commands."
                                    ]
                                },
                                explanations: [
                                    "SSH tunnels are common when databases are inside private networks."
                                ]
                            },
                            {
                                description: "Common connection error and debugging",
                                codeExamples: [
                                    {
                                        description: "Error: connection refused or timeout",
                                        code: "psql: error: could not connect to server: Connection refused\n\tIs the server running on host \"mydb.example.com\" and accepting\n\tTCP/IP connections on port 5432?",
                                        explanations: [
                                            "The database is not reachable at the given address/port.",
                                            "Possible causes: incorrect endpoint, security group/firewall blocking, database not running.",
                                            "Debug: verify endpoint, check security group rules, test with telnet or nc."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "-- If fixed: psql connects successfully.",
                                    explanations: [
                                        "After allowing IP in security group and confirming endpoint, connection succeeds."
                                    ]
                                },
                                explanations: [
                                    "Connection issues are usually network or configuration related."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Mobile apps connect to cloud databases via REST APIs that internally use connection pooling to manage database connections.",
                            "Enterprises use VPC peering or AWS PrivateLink to connect application servers to RDS instances without public internet.",
                            "Developers use local SSH tunnels to access staging databases hosted in private subnets.",
                            "Serverless functions (AWS Lambda, Azure Functions) connect to DBaaS using IAM-based authentication instead of passwords."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using the wrong endpoint or port",
                                codeExamples: [
                                    {
                                        description: "Incorrect: trying to connect to RDS with default mysql port but endpoint is for PostgreSQL",
                                        code: "mysql -h mydb.abcdef.us-east-1.rds.amazonaws.com -P 5432 -u admin -p",
                                        explanations: [
                                            "The endpoint is for an RDS PostgreSQL instance, not MySQL.",
                                            "Port 5432 is PostgreSQL, but mysql client speaks MySQL protocol, so connection fails.",
                                            "Check engine type and use appropriate client/port."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use psql for PostgreSQL",
                                        code: "psql -h mydb.abcdef.us-east-1.rds.amazonaws.com -p 5432 -U admin -d mydb",
                                        explanations: [
                                            "Match client to database engine.",
                                            "Connection succeeds."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always know the database engine and its default port."
                                ]
                            },
                            {
                                description: "Ignoring SSL requirement leading to MITM vulnerability",
                                codeExamples: [
                                    {
                                        description: "Incorrect: connecting without SSL over public internet",
                                        code: "mysql -h mydb.example.com -u user -p --skip-ssl",
                                        explanations: [
                                            "Data is transmitted in plaintext, including credentials and query results.",
                                            "Attackers can intercept sensitive information.",
                                            "Solution: always use SSL/TLS."
                                        ]
                                    },
                                    {
                                        description: "Corrected: enforce SSL",
                                        code: "mysql -h mydb.example.com -u user -p --ssl-mode=REQUIRED",
                                        explanations: [
                                            "This forces an encrypted connection.",
                                            "Data is protected in transit."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "SSL/TLS is non-negotiable for remote database connections."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "AWS RDS Connecting to a DB Instance - https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToInstance.html",
                            "Azure SQL Database Connection Strings - https://learn.microsoft.com/en-us/azure/azure-sql/database/connect-query-content-reference-guide",
                            "Google Cloud SQL Connecting - https://cloud.google.com/sql/docs/mysql/connect-overview"
                        ]
                    }
                ]
            },
            {
                title: "Security in SQL Hosting",
                definitions: [
                    "Security in SQL hosting encompasses the practices and configurations required to protect hosted databases from unauthorized access, data breaches, and other threats.",
                    "A multi-layered approach that includes network security, access control, encryption at rest and in transit, auditing, and compliance with regulatory standards, applied to cloud or managed database environments.",
                    "It's like locking all doors and windows, installing an alarm, and having a guard check IDs before anyone can enter the database building."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a user with least privilege in MySQL (hosted)",
                                    code: "CREATE USER 'app_user'@'%' IDENTIFIED BY 'strong_password';\nGRANT SELECT, INSERT, UPDATE ON mydb.* TO 'app_user'@'%';\n-- No DELETE, DROP, or administrative privileges",
                                    explanations: [
                                        "The user is created with a password and can connect from any host ('%').",
                                        "Grants are limited to specific operations on specific database.",
                                        "This limits damage if credentials are compromised."
                                    ]
                                },
                                {
                                    description: "Enabling encryption at rest on AWS RDS",
                                    code: "aws rds create-db-instance \\\n    --db-instance-identifier mydb \\\n    --storage-encrypted \\\n    --kms-key-id arn:aws:kms:us-east-1:123456789012:key/abcd-1234 \\\n    ...",
                                    explanations: [
                                        "`--storage-encrypted` enables encryption for the underlying storage.",
                                        "`--kms-key-id` specifies a customer-managed KMS key.",
                                        "Encryption at rest protects data if physical storage is compromised."
                                    ]
                                },
                                {
                                    description: "Configuring network isolation with VPC security groups",
                                    code: "aws ec2 authorize-security-group-ingress --group-id sg-12345 --protocol tcp --port 3306 --source-group sg-appserver",
                                    explanations: [
                                        "Allows inbound traffic on port 3306 only from instances in security group sg-appserver.",
                                        "This restricts access to application servers only, not the public.",
                                        "Combined with private subnets, the database is not directly reachable from internet."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Securing an Azure SQL Database with firewall rules and AAD authentication",
                                codeExamples: [
                                    {
                                        description: "Creating a firewall rule for a specific IP",
                                        code: "az sql server firewall-rule create \\\n    --resource-group myResourceGroup \\\n    --server myServer \\\n    --name AllowMyIP \\\n    --start-ip-address 203.0.113.10 \\\n    --end-ip-address 203.0.113.10",
                                        explanations: [
                                            "This allows connections only from the specified IP address.",
                                            "Firewall rules are evaluated before authentication.",
                                            "No other IPs can reach the server."
                                        ]
                                    },
                                    {
                                        description: "Configuring Azure AD admin for SQL Database",
                                        code: "az sql server ad-admin create \\\n    --resource-group myResourceGroup \\\n    --server myServer \\\n    --display-name 'DBAdmin Group' \\\n    --object-id '00000000-0000-0000-0000-000000000000'",
                                        explanations: [
                                            "Sets an Azure Active Directory group as the SQL Server admin.",
                                            "Allows Azure AD authentication, eliminating SQL usernames/passwords.",
                                            "Integrates with corporate SSO and MFA."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Firewall rule created. Azure AD admin configured.",
                                    explanations: [
                                        "The database is now protected by network and identity controls.",
                                        "Users can log in with their Azure AD credentials."
                                    ]
                                },
                                explanations: [
                                    "Cloud-native security features simplify compliance."
                                ]
                            },
                            {
                                description: "Enabling audit logging on Google Cloud SQL",
                                codeExamples: [
                                    {
                                        description: "Using gcloud to enable audit logs",
                                        code: "gcloud sql instances patch myinstance \\\n    --audit-log=ADMIN_READ,ADMIN_WRITE,DATA_READ,DATA_WRITE",
                                        explanations: [
                                            "Enables audit logging for admin and data operations.",
                                            "Logs are sent to Cloud Logging for analysis.",
                                            "This helps detect unauthorized access or changes."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Patching Cloud SQL instance...done.",
                                    explanations: [
                                        "Audit logs are now being generated.",
                                        "Security teams can monitor and alert on suspicious activity."
                                    ]
                                },
                                explanations: [
                                    "Auditing is essential for compliance and incident response."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Capital One suffered a data breach in 2019 partly due to a misconfigured firewall on a cloud database, exposing 100 million customer records.",
                            "Many organizations use cloud database services that are FedRAMP authorized for government workloads.",
                            "Startups often rely on cloud provider-managed encryption and IAM to achieve security without a dedicated security team.",
                            "The use of AWS IAM database authentication for RDS is growing to eliminate password management."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Publicly accessible database with weak password",
                                codeExamples: [
                                    {
                                        description: "Incorrect: RDS instance with PubliclyAccessible=true and simple password",
                                        code: "aws rds create-db-instance --publicly-accessible --master-username admin --master-user-password password123 ...",
                                        explanations: [
                                            "Anyone on the internet can attempt to connect.",
                                            "Weak password is easily brute-forced.",
                                            "Solution: set PubliclyAccessible=false, use strong passwords, and restrict via security groups."
                                        ]
                                    },
                                    {
                                        description: "Corrected: private instance with strong password",
                                        code: "aws rds create-db-instance --no-publicly-accessible --master-username admin --master-user-password 'X9#kL2$pQ!z' --vpc-security-group-ids sg-private ...",
                                        explanations: [
                                            "The instance is not reachable from the internet.",
                                            "Strong password adds another layer.",
                                            "Only resources within the VPC can connect."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Never expose databases to the public internet without strong controls."
                                ]
                            },
                            {
                                description: "Overly permissive database user",
                                codeExamples: [
                                    {
                                        description: "Incorrect: granting ALL privileges to application user",
                                        code: "GRANT ALL PRIVILEGES ON *.* TO 'app_user'@'%';",
                                        explanations: [
                                            "The application user can drop tables, create users, or access other databases.",
                                            "If compromised, attacker has full control.",
                                            "Solution: grant only necessary privileges on specific database."
                                        ]
                                    },
                                    {
                                        description: "Corrected: least privilege grant",
                                        code: "GRANT SELECT, INSERT, UPDATE ON mydb.* TO 'app_user'@'%';",
                                        explanations: [
                                            "Now user can only perform required operations on mydb.",
                                            "Reduces blast radius of a breach."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always apply the principle of least privilege."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "AWS RDS Security - https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html",
                            "Azure SQL Database Security - https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview",
                            "Google Cloud SQL Security - https://cloud.google.com/sql/docs/mysql/security"
                        ]
                    }
                ]
            },
            {
                title: "Backup and High Availability in SQL Hosting",
                definitions: [
                    "Backup and high availability in SQL hosting refer to the mechanisms and configurations that ensure data durability, recoverability, and continuous operation in the event of failures or disasters.",
                    "A set of managed features including automated backups, point-in-time recovery, replication, failover, and multi-region deployment that provide recovery point objectives (RPO) and recovery time objectives (RTO) suitable for business requirements.",
                    "It's like having multiple copies of your important files and a spare generator so that even if something breaks, you can quickly get back to work without losing your data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Enabling automatic backups on AWS RDS",
                                    code: "aws rds create-db-instance \\\n    --db-instance-identifier mydb \\\n    --backup-retention-period 7 \\\n    --preferred-backup-window 03:00-04:00 \\\n    --multi-az \\\n    ...",
                                    explanations: [
                                        "`--backup-retention-period` sets days to retain automated backups (0 disables).",
                                        "`--preferred-backup-window` defines daily backup time.",
                                        "`--multi-az` enables synchronous replication to a standby in a different Availability Zone for high availability.",
                                        "Backups are stored in S3 and used for point-in-time recovery."
                                    ]
                                },
                                {
                                    description: "Configuring geo-replication in Azure SQL Database",
                                    code: "az sql db replica create \\\n    --resource-group myResourceGroup \\\n    --server myServer \\\n    --name myDatabase \\\n    --partner-server mySecondaryServer \\\n    --service-objective S0",
                                    explanations: [
                                        "Creates a read-only secondary replica in a different region.",
                                        "Provides disaster recovery and read scale-out.",
                                        "Failover can be manual or automatic (with auto-failover groups)."
                                    ]
                                },
                                {
                                    description: "Setting up high availability with Google Cloud SQL",
                                    code: "gcloud sql instances create myinstance \\\n    --availability-type=REGIONAL \\\n    --enable-bin-log \\\n    --backup-start-time=03:00",
                                    explanations: [
                                        "`--availability-type=REGIONAL` provides automatic failover within a region.",
                                        "`--enable-bin-log` enables binary logging for point-in-time recovery.",
                                        "`--backup-start-time` schedules daily automated backups."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Restoring an Amazon RDS instance to a point in time",
                                codeExamples: [
                                    {
                                        description: "Using AWS CLI to restore",
                                        code: "aws rds restore-db-instance-to-point-in-time \\\n    --source-db-instance-identifier mydb \\\n    --target-db-instance-identifier mydb-restored \\\n    --restore-time 2025-01-01T10:00:00Z",
                                        explanations: [
                                            "Creates a new RDS instance from a specific point in time.",
                                            "The source instance remains unchanged.",
                                            "After restore, applications can be pointed to the new instance.",
                                            "This is useful for recovering from accidental data deletion."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "DB instance mydb-restored created.",
                                    explanations: [
                                        "The new instance contains data as of the specified time.",
                                        "It is a separate instance with its own endpoint."
                                    ]
                                },
                                explanations: [
                                    "Point-in-time recovery is a key feature of managed backups."
                                ]
                            },
                            {
                                description: "Testing failover in Azure SQL Database",
                                codeExamples: [
                                    {
                                        description: "Initiating planned failover",
                                        code: "az sql db replica set-primary \\\n    --resource-group myResourceGroup \\\n    --server mySecondaryServer \\\n    --name myDatabase",
                                        explanations: [
                                            "Promotes the secondary replica to primary.",
                                            "The former primary becomes secondary (if configured).",
                                            "This tests disaster recovery procedures without data loss."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Failover completed successfully.",
                                    explanations: [
                                        "The database is now served from the secondary region.",
                                        "This validates the high availability setup."
                                    ]
                                },
                                explanations: [
                                    "Regular failover testing is essential for DR readiness."
                                ]
                            },
                            {
                                description: "Creating a manual snapshot in Google Cloud SQL",
                                codeExamples: [
                                    {
                                        description: "Using gcloud to create a snapshot",
                                        code: "gcloud sql backups create --instance=myinstance --description='Before major release'",
                                        explanations: [
                                            "Creates an on-demand backup.",
                                            "Snapshots can be retained indefinitely and used to restore later.",
                                            "Useful before risky operations like schema changes."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Backup created.",
                                    explanations: [
                                        "The backup is stored in Cloud Storage.",
                                        "It can be restored using `gcloud sql backups restore`."
                                    ]
                                },
                                explanations: [
                                    "Manual backups provide additional control and safety."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "E-commerce sites use Multi-AZ deployments to ensure continuous availability during peak shopping seasons.",
                            "Financial services rely on point-in-time recovery to meet strict RPO requirements (e.g., less than 5 minutes).",
                            "SaaS providers use read replicas for both disaster recovery and read scale-out.",
                            "Many organizations perform quarterly DR tests by restoring from backups into isolated environments."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Not enabling automated backups",
                                codeExamples: [
                                    {
                                        description: "Incorrect: creating RDS instance with backup retention 0",
                                        code: "aws rds create-db-instance --backup-retention-period 0 ...",
                                        explanations: [
                                            "No automated backups are taken.",
                                            "Data cannot be recovered if failure occurs.",
                                            "Solution: set retention period at least 1 day, ideally 7+."
                                        ]
                                    },
                                    {
                                        description: "Corrected: enable backups with appropriate retention",
                                        code: "aws rds create-db-instance --backup-retention-period 30 ...",
                                        explanations: [
                                            "Backups are retained for 30 days.",
                                            "Point-in-time recovery is available within that window."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always enable backups; they are the last line of defense."
                                ]
                            },
                            {
                                description: "Assuming high availability prevents data loss from user errors",
                                codeExamples: [
                                    {
                                        description: "Incorrect: Multi-AZ but no point-in-time recovery",
                                        code: "A developer accidentally drops a table. Multi-AZ replicates the drop to standby; data is lost.",
                                        explanations: [
                                            "High availability protects against infrastructure failure, not logical errors.",
                                            "Point-in-time recovery or backups are needed to undo the mistake.",
                                            "Solution: enable automated backups and use PITR."
                                        ]
                                    },
                                    {
                                        description: "Corrected: restore from point-in-time before the drop",
                                        code: "aws rds restore-db-instance-to-point-in-time --source-db-instance-identifier mydb --target-db-instance-identifier mydb-fixed --restore-time 2025-01-01T09:59:00Z",
                                        explanations: [
                                            "Restore to a time just before the table drop.",
                                            "Data is recovered."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "High availability and backups serve different purposes."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "AWS RDS Backups and Restore - https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.html",
                            "Azure SQL Database Automated Backups - https://learn.microsoft.com/en-us/azure/azure-sql/database/automated-backups-overview",
                            "Google Cloud SQL Backups - https://cloud.google.com/sql/docs/mysql/backup-recovery/backups"
                        ]
                    }
                ]
            }
        ]
    }
]