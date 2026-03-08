/**
 * ════════════════════════════════════════════════════
 *  PORTFOLIO PROJECTS DATA
 * ════════════════════════════════════════════════════
 *
 *  TO ADD A NEW PROJECT:
 *  1. Copy the  projects/_template/  folder
 *  2. Rename it  projects/your-project-name/
 *  3. Replace  thumbnail.png  with your project image
 *  4. Edit  projects/your-project-name/index.html  with your details
 *  5. Add a new entry to the PROJECTS array below
 *  6. Save — the card will appear on the main page automatically
 *
 *  FIELD REFERENCE:
 *   id         → must match the folder name (used for the detail page link)
 *   title      → card heading
 *   shortDesc  → 1-2 sentence summary shown on the card
 *   tags       → tech stack badges (array of strings)
 *   thumbnail  → image path relative to the site root
 *   github     → GitHub URL (or null)
 *   live       → live demo URL (or null)
 *   category   → label shown as an overlay chip
 * ════════════════════════════════════════════════════
 */

window.PROJECTS = [
  {
    id:          'lending-club',
    title:       'Lending Club Analysis',
    shortDesc:   'Big data analysis of loan data using PySpark to identify default risk patterns and creditworthiness signals from high-volume financial datasets.',
    tags:        ['PySpark', 'Python', 'SparkSQL', 'Amazon EMR'],
    thumbnail:   'projects/lending-club/thumbnail.png',
    github:      'https://github.com/isaikirany/lendingclub-project',
    live:        null,
    category:    'Big Data',
  },
  {
    id:          'data-quality-databricks',
    title:       'Data Quality Checks with Databricks',
    shortDesc:   'Automated data quality framework using Azure Databricks and PySpark — validates schema consistency, completeness, and referential integrity across Delta Lake layers.',
    tags:        ['Azure Databricks', 'PySpark', 'SparkSQL', 'Delta Lake'],
    thumbnail:   'projects/data-quality-databricks/thumbnail.png',
    github:      'https://github.com/isaikirany/Data-Quality-Checks-Using-Databricks',
    live:        null,
    category:    'Data Engineering',
  },
  {
    id:          'data-quality-pipeline',
    title:       'Automated Data Quality Pipeline',
    shortDesc:   'End-to-end automated pipeline for file processing using Azure Data Factory and Databricks — handles ingestion, validation, transformation, and error alerting across the medallion architecture.',
    tags:        ['Azure Data Factory', 'Azure Databricks', 'PySpark', 'Python'],
    thumbnail:   'projects/data-quality-pipeline/thumbnail.png',
    github:      null,
    live:        null,
    category:    'Data Engineering',
  },
  {
    id:          'supply-sight-360',
    title:       'Supply Sight 360',
    shortDesc:   'Comprehensive Power BI dashboard providing 360° visibility into supply chain operations — tracking inventory, material waste, reusability metrics, and cost optimization signals.',
    tags:        ['Power BI', 'SQL', 'DAX', 'Supply Chain'],
    thumbnail:   'projects/supply-sight-360/thumbnail.png',
    github:      null,
    live:        'https://app.powerbi.com/view?r=eyJrIjoiZmYxZjI2ZDEtYjQxYS00ODdjLWFmZDgtMDJjZTQ2YjFkZDgyIiwidCI6IjJlNDY5NDhhLTZiNjAtNGMxOC04YWY4LWQ5MDIyMmUxNWM3YiIsImMiOjN9',
    category:    'Analytics & BI',
  },
  {
    id:          'ssis-pipeline',
    title:       'SSIS Pipeline Project',
    shortDesc:   'Enterprise-grade SQL Server Integration Services pipeline for extracting, transforming, and loading data across heterogeneous sources — featuring error handling, logging, and audit trails.',
    tags:        ['SSIS', 'SQL Server', 'ETL', 'SSRS'],
    thumbnail:   'projects/ssis-pipeline/thumbnail.jpg',
    github:      null,
    live:        null,
    category:    'ETL Engineering',
  },
  {
    id:          'eda-python',
    title:       'Exploratory Data Analysis with Python',
    shortDesc:   'Comprehensive EDA leveraging pandas, matplotlib, seaborn, and Plotly to uncover patterns, outliers, and correlations in complex datasets — with visual storytelling for business stakeholders.',
    tags:        ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    thumbnail:   'projects/eda-python/thumbnail.png',
    github:      null,
    live:        null,
    category:    'Data Science',
  },
];
