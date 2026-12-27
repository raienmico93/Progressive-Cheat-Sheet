import { type Components } from "../../../../components/Documentation"

export const Setup: Components[] = [
    {
        title: ''
    }
]

/*
Setting up a SQL environment depends on whether you're developing locally, testing in isolated containers, or deploying to production in the cloud.

---

## 1. Command Line Interface (CLI) Tools

CLI tools are the fastest, lightest way to interact with database engines. Developers and DBAs rely on them for rapid querying, automation scripts, and server management over remote SSH connections.

* **`psql` (PostgreSQL):** The native terminal client for Postgres. It supports formatting, metacommands (like `\dt` to list tables or `\d` to inspect schemas), and script execution.
```bash
psql -h localhost -U postgres -d testdb

```


* **`mysql` / MySQL Shell (`mysqlsh`):** The standard `mysql` client handles SQL execution, while `mysqlsh` adds advanced capabilities like interactive JavaScript and Python modes alongside SQL.
```bash
mysql -u root -p -h 127.0.0.1

```


* **`sqlcmd` (Microsoft SQL Server):** The official cross-platform command-line utility for MS SQL Server and Azure SQL. Modern versions run on Microsoft ODBC Driver 18 with encryption enabled by default.
```bash
sqlcmd -S localhost,1433 -U sa -P 'YourStrongPassword!' -C

```



---

## 2. GUI Tools

Graphical User Interface (GUI) tools provide visual schema design, ER diagram generation, index tuning dashboards, and graphical query execution plans.

| GUI Tool | Target Engine(s) | Key Strengths | Best For |
| --- | --- | --- | --- |
| **MySQL Workbench** | MySQL / MariaDB | Official tool, visual ER diagram modeling, server health diagnostics. | Native MySQL schema design & administration. |
| **pgAdmin 4** | PostgreSQL | Graphical query plan analyzer, server metrics dashboard, cross-platform (Web & Desktop). | In-depth PostgreSQL management. |
| **SQL Server Management Studio (SSMS)** | SQL Server / Azure SQL | SQL Server Profiler, deep engine configuration, backup/restore wizards. | Enterprise Microsoft SQL ecosystems. |
| **DBeaver / DataGrip** | Universal (Multi-engine) | JDBC driver support for almost any database, clean interface, cross-dialect autocomplete. | Developers working across multiple SQL dialects. |

---

## 3. Cloud-Based SQL Platforms

Fully managed cloud database services abstract away host OS patching, hardware provisioning, automated backups, and storage expansion.

* **AWS RDS (Relational Database Service):** Supports PostgreSQL, MySQL, MariaDB, SQL Server, and Oracle, as well as AWS’s cloud-native **Amazon Aurora**. Features Multi-AZ automated failover and read-replica scaling.
* **Azure SQL (Database & Managed Instance):** Microsoft’s fully managed SQL Server offering. Provides serverless auto-scaling, AI-powered automatic index tuning, and native Microsoft Entra ID (Active Directory) authentication.
* **Google Cloud SQL:** Supports PostgreSQL, MySQL, and SQL Server. Features automatic storage expansion, integration with Google Cloud IAM, and direct connectivity to BigQuery for analytical workloads.

---

## 4. Docker Containers for Database Testing

Docker is the preferred approach for local database setup because it isolates the database from your host OS, prevents version conflicts, and allows instant teardown after testing.

## Setting Up a Test Database in Docker

1. **Run the containerized database:** 1-2 minutes.
Spin up a fresh database container by setting the environment variables for credentials and binding host ports.

```bash
# Run a temporary PostgreSQL container
docker run --name dev-postgres \
  -e POSTGRES_PASSWORD=mysecretpassword \
  -e POSTGRES_DB=devdb \
  -p 5432:5432 \
  -d postgres:16-alpine

```


2. **Verify container status:** Instant.
Confirm that the database process is running cleanly and listening on the designated host port:

```bash
docker ps

```


3. **Connect via CLI or GUI:** 1 minute.
Connect to `localhost:5432` using your preferred CLI (`psql`) or GUI (DBeaver/pgAdmin) with `devdb` as the database name and `postgres` as the user.


4. **Clean up or persist data:** When testing finishes.
To completely wipe test data, stop and remove the container. If you want persistence across container restarts, attach a named volume: `-v pgdata:/var/lib/postgresql/data`.


---

## 5. Sample Database Installation

Sample databases provide realistic business models with multiple related tables, foreign keys, stored procedures, and sample datasets for practicing queries or benchmarking performance.

* **Northwind:**
* **Domain:** ERP sales data for *Northwind Traders*, a global food import/export company.
* **Best For:** Learning fundamental relational concepts like `JOIN`, `GROUP BY`, customer orders, and line items.
* **Compatibility:** Originally SQL Server; widely ported to PostgreSQL, MySQL, and SQLite.


* **Sakila:**
* **Domain:** DVD rental store chain operations.
* **Best For:** Intermediate to advanced queries involving views, stored procedures, triggers, and spatial data.
* **Compatibility:** Official MySQL sample database (also ported to PostgreSQL).


* **AdventureWorks:**
* **Domain:** Large-scale bicycle manufacturing enterprise.
* **Best For:** Enterprise-grade database design with multi-schema partitioning (`HumanResources`, `Person`, `Production`, `Purchasing`, `Sales`) and Data Warehouse (`AdventureWorksDW`) variants.
* **Compatibility:** Microsoft SQL Server and Azure SQL.



---

## 6. Official References & Documentation

* **Docker Databases:** [Docker Official Guide on Containerized Databases](https://docs.docker.com/guides/databases/)
* **MySQL Sakila:** [MySQL Developer Zone - Sakila Sample Database](https://dev.mysql.com/doc/sakila/en/)
* **Microsoft AdventureWorks:** [Microsoft Learn - AdventureWorks Installation & Configuration](https://learn.microsoft.com/en-us/sql/samples/adventureworks-install-configure)
* **Northwind Repository:** [Microsoft SQL Server Samples - Northwind & Pubs GitHub Repo](https://github.com/microsoft/sql-server-samples/tree/master/samples/databases/northwind-pubs)
* **SQL Server Containers:** [Microsoft Container Registry - SQL Server Images](https://mcr.microsoft.com/product/mssql/server/about)
*/