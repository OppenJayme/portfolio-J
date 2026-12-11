export type Project = {
  featured?: boolean;
  source?: string;
  live?: string;
  gallery?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  }[];
  presentation?: string;
  code?: string;
  maps?: { title: string; path: string }[];
  slug: string;
  title: string;
  category: string;
  summary: string;
  context: string;
  tools: string[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  caption?: string;
  repository?: string;
  report?: string;
  highlight: { value: string; label: string };
  problem: string;
  process: { title: string; text: string }[];
  insights: { title: string; text: string }[];
  outcome: string;
  limitations: string;
};

export const projects: Project[] = [
  {
    slug: "wwtt-reporting-automation",
    title: "A daily report. A working morning, reclaimed.",
    category: "Reporting automation",
    summary:
      "An Excel and Power Query workflow that took daily reporting from roughly three hours to five minutes during my Business Operations internship.",
    context: "Professional work · Lexmark/Xerox internship",
    tools: ["Excel", "Power Query", "VBA", "PivotTables"],
    image: "/images/wwtt-dashboard-redacted.png",
    imageWidth: 1596,
    imageHeight: 986,
    imageAlt:
      "Name-redacted WWTT daily reporting dashboard showing previous and current ticket snapshots, movement categories, and geographic breakdowns.",
    caption:
      "Sanitized preview of the supplied WWTT dashboard. Employee-name labels have been obscured; the displayed KPI values match the supplied screenshot. This is a historical snapshot, not live company data.",
    highlight: {
      value: "3 hours → 5 min",
      label: "Approximate daily processing time",
    },
    problem:
      "The WWTT daily reporting process required roughly three hours of manual work. Comparing daily snapshots, tracking ticket movements, categorizing records, and preparing summaries consumed time that could otherwise support business operations.",
    process: [
      {
        title: "Understand the daily comparison",
        text: "Reconciled daily ticket snapshots using full outer joins, ticket IDs, and opening-date rules to distinguish new, ongoing, and exited tickets.",
      },
      {
        title: "Build repeatable transformations",
        text: "Used Excel and Power Query to clean and compare snapshots, identify ticket movements, and categorize records for the report.",
      },
      {
        title: "Produce reporting outputs",
        text: "Built a VBA workflow to refresh queries and PivotTables, generate dashboards and email-ready summaries, and save dated exports. This replaced a sequence of manual preparation steps with a repeatable workflow.",
      },
    ],
    insights: [
      {
        title: "Automate the preparation",
        text: "The largest opportunity was in the recurring comparison and categorization work that came before the final report.",
      },
      {
        title: "Make movements visible",
        text: "Comparing snapshots made it possible to separate new records from existing records and summarize changes for daily operational review.",
      },
      {
        title: "Use the tools already at hand",
        text: "Excel, Power Query, and PivotTables were sufficient to deliver the workflow within the reporting environment.",
      },
    ],
    outcome:
      "Daily processing fell from approximately 180 minutes to approximately 5 minutes: about 175 minutes saved per run. These are my reported internship timings, rather than an independently audited benchmark.",
    limitations:
      "This case study describes the workflow at a high level, supported by my CV and internship account. The dashboard preview was supplied for this portfolio and edited to obscure employee names. No underlying records, internal-system access, or workbook are published. Timings are approximate, and screenshot totals describe only the displayed historical snapshot.",
  },
  {
    slug: "adventure-works-sales",
    title: "An executive view of what drives sales.",
    category: "Business intelligence",
    summary:
      "A Power BI report connecting revenue, profitability, geography, and reseller performance in one executive view.",
    context: "Instructor-led masterclass, refined for my portfolio",
    tools: ["Power BI", "Power Query", "DAX", "Data modeling"],
    image: "/images/adventure-works.png",
    imageWidth: 2560,
    imageHeight: 1460,
    imageAlt:
      "Adventure Works Power BI dashboard showing revenue, units, profit, revenue trends, country performance, product categories, and reseller business types.",
    caption:
      "Original Power BI report export. The figures describe the Adventure Works sample dataset, not a client engagement.",
    repository:
      "https://github.com/OppenJayme/Adventure-Works-Executive-Sales-Report",
    report:
      "https://github.com/OppenJayme/Adventure-Works-Executive-Sales-Report/blob/main/AdventureWorksExecutiveSalesReport.pdf",
    highlight: { value: "$109.81M", label: "Revenue in the sample report" },
    problem:
      "Leadership needs to understand more than total sales. The report asks how revenue changes over time, which markets and products contribute most, and which reseller channels support performance.",
    process: [
      {
        title: "Shape the sales data",
        text: "Inspected and transformed the Adventure Works workbook with Power Query. The documented source includes sales, orders, dates, products, customers, resellers, and sales territories.",
      },
      {
        title: "Model and measure",
        text: "Used star-schema modeling and relationships to support analysis across those dimensions. DAX measures surface revenue, units sold, profit, and profit margin.",
      },
      {
        title: "Design for an executive scan",
        text: "Organized headline KPIs above revenue trends and geographic, category, and reseller breakdowns. Slicers provide fiscal-year exploration without crowding the main view.",
      },
    ],
    insights: [
      {
        title: "Start with profitability",
        text: "The report summarizes $109.81M in revenue, $12.55M in profit, and an 11.43% profit margin, alongside 274.78K units sold.",
      },
      {
        title: "Understand concentration",
        text: "In the documented dashboard view, the United States leads revenue and Bikes dominate category sales. These concentrations are useful starting points for reviewing market and product exposure.",
      },
      {
        title: "Compare the reseller mix",
        text: "Warehouse and Value Added Reseller are the strongest contributing business types in the selected view, adding a channel perspective to the sales story.",
      },
    ],
    outcome:
      "The deliverable is an executive-facing Power BI report, with its source file, PDF export, dataset, and dashboard image available in the repository. It demonstrates the workflow from data preparation to modeled KPIs and business communication.",
    limitations:
      "Built through a live masterclass led by Abraham Avila Jr. of DataSense Analytics, then refined for portfolio presentation. This is a guided project using sample data. Findings describe the documented report view and can change with filters; no commercial uplift is claimed.",
  },
  {
    slug: "manufacturing-downtime",
    title: "Finding where production time goes.",
    category: "Operations analytics",
    summary:
      "An analysis of a soda bottling line that turns downtime records into a focused set of operational priorities.",
    context: "National Data Challenge 2025 · Participant project",
    tools: ["Power BI", "Excel", "Operational analysis"],
    image: "/images/manufacturing.jpg",
    imageWidth: 1537,
    imageHeight: 869,
    imageAlt:
      "Manufacturing Downtime Analysis Power BI dashboard with line efficiency, downtime minutes, downtime causes, product performance, and operator comparisons.",
    caption:
      "Original dashboard from my National Data Challenge 2025 participant project, using the Maven manufacturing scenario.",
    repository:
      "https://github.com/OppenJayme/National-Data-Challenge-2025-Manufacturing-Downtime-Analysis",
    report:
      "https://github.com/OppenJayme/National-Data-Challenge-2025-Manufacturing-Downtime-Analysis/blob/main/ManufacturingDowntimeAnalysis.pdf",
    highlight: {
      value: "1,388 min",
      label: "Downtime identified across 38 batches",
    },
    problem:
      "A soda bottling line needs to identify where productive time is lost. The analysis compares actual production time with an ideal baseline, then examines downtime by cause, product, date, and operator to inform corrective action.",
    process: [
      {
        title: "Connect the production context",
        text: "Worked with four source tables: line productivity, products, downtime factors, and line downtime. The dataset covers 38 batches, six products, four operators, and five active production dates.",
      },
      {
        title: "Compare actual and ideal time",
        text: "Used the report to compare 3,858 minutes of actual production time with a 2,470-minute ideal baseline. The 1,388-minute gap matches recorded downtime.",
      },
      {
        title: "Prioritize the causes",
        text: "Examined downtime factors alongside product and operator totals, then developed recommendations for equipment checks, material readiness, changeovers, and process consistency.",
      },
    ],
    insights: [
      {
        title: "Equipment is a priority",
        text: "Machine adjustment accounts for 332 minutes and machine failure for 254 minutes. Together, they represent 586 minutes of recorded downtime.",
      },
      {
        title: "Material readiness matters",
        text: "Inventory shortage contributes another 225 minutes. Pre-run material checks are a practical recommendation alongside equipment root-cause analysis.",
      },
      {
        title: "Compare fairly before intervening",
        text: "CO-600 has the highest downtime total at 494 minutes, but also the most batches at 15. Operator and product totals need workload and product-mix context before assigning responsibility.",
      },
    ],
    outcome:
      "The observed line efficiency is 64.02%. The source classification labels 55.91% of downtime as operator-related or preventable. The report translates these findings into proposed maintenance, readiness, and process improvements; it does not claim those changes were implemented.",
    limitations:
      "A competition participant project using a Maven Data Playground scenario, not a manufacturing client engagement. The observation window is short. Preventable classifications indicate where to investigate, not guaranteed recoverable time, and aggregate operator totals do not establish individual performance.",
  },
  {
    slug: "la-crime-demographics",
    presentation: "https://canva.link/o8cy7dapbf5gknq",
    maps: [
      ...[2020, 2021, 2022, 2023, 2024].map((year) => ({
        title: `Unresolved incidents · ${year}`,
        path: `/visualizations/unresolved-${year}.html`,
      })),
      ...["H", "W", "B", "F"].map((code) => ({
        title: `Victim descent · source code ${code}`,
        path: `/visualizations/victim-${code}.html`,
      })),
    ],
    title: "Giving complex incident data a structure.",
    category: "Python & SQL exploration",
    summary:
      "Preparing Los Angeles crime records for demographic and geographic exploration with Python, dimensional modeling, and SQL Server tooling.",
    context: "Exploratory data analysis & data warehousing project",
    tools: ["Python", "Pandas", "SQL Server", "Folium", "Dimensional modeling"],
    image: "/images/crime-demographics.png",
    imageWidth: 938,
    imageHeight: 701,
    imageAlt:
      "Original notebook heatmap of selected incident counts by victim descent code and Los Angeles area, including 77th Street, Central, Hollywood, Pacific, and Southwest.",
    caption:
      "Authentic output extracted from cell 6 of the committed notebook. It visualizes selected, hard-coded derived counts; it is not a complete citywide or population-adjusted comparison.",
    repository:
      "https://github.com/OppenJayme/crime-victim-demographics-analysis",
    highlight: {
      value: "Fact + dimensions",
      label: "A structured foundation for exploration",
    },
    problem:
      "Los Angeles incident records combine dates, areas, crime types, investigation statuses, locations, premises, and victim attributes. The project explores how a structured fact table and supporting dimensions can make these records easier to join, compare, and visualize.",
    process: [
      {
        title: "Prepare dimensions and join records",
        text: "The Pandas notebook loads the LAPD source data and selected dimension workbooks, normalizes fields, and joins records to construct a fact table.",
      },
      {
        title: "Build a warehousing foundation",
        text: "The documented project uses SQL Server and SSIS alongside Python. Its preserved outputs include a final fact-table workbook and the dimensions referenced by the canonical notebook.",
      },
      {
        title: "Explore geographic patterns",
        text: "Used Folium and notebook visualizations to explore area-level concentration, victim demographics, and unresolved incidents. The repository includes geographic HTML exports and comparative heatmaps.",
      },
    ],
    insights: [
      {
        title: "Keep the analysis grain visible",
        text: "Area totals and demographic subsets answer different questions. The displayed heatmap is a selected comparison, so blank cells should not be interpreted as zero incidents.",
      },
      {
        title: "Counts require context",
        text: "Observed incident counts are not population-adjusted risk estimates. Reporting practices, missing attributes, and geographic aggregation limit what can be concluded about communities.",
      },
      {
        title: "Separate exploration from validation",
        text: "The notebook contains manually entered derived tables as well as data-loading steps. Those visual outputs are useful exploration, but need a reproducible query path before supporting stronger conclusions.",
      },
    ],
    outcome:
      "The project preserves a canonical notebook, supporting dimensions, an exported fact table, and geographic visualizations. Its strongest demonstration is data preparation and analytical structure. No causal finding, policy impact, or independently verified demographic ranking is claimed.",
    limitations:
      "This is an early exploratory project. The raw CSV is not included because of its size, some repository documentation still contains local Windows links, and selected visualization inputs are hard-coded. Reproducing and validating all findings requires obtaining the source data and checking those transformations. The screenshot faithfully shows the existing notebook output.",
  },
  {
    slug: "layoffs-data-cleaning",
    featured: false,
    title: "Reliable analysis starts with cleaner records.",
    category: "SQL data cleaning",
    summary:
      "A MySQL cleaning workflow for a layoffs dataset: staging, duplicate detection, text standardization, dates, and missing values.",
    context: "Guided learning · Alex the Analyst Data Analyst Bootcamp",
    tools: ["MySQL", "MySQL Workbench", "SQL"],
    source: "/work/layoffs-cleaning-original.sql",
    code: "ROW_NUMBER() OVER (\n  PARTITION BY company, location, industry,\n    total_laid_off, percentage_laid_off,\n    `date`, stage, country, funds_raised_millions\n) AS row_num",
    highlight: {
      value: "Preserve → clean",
      label: "Staging keeps the original data intact",
    },
    problem:
      "Inconsistent company names, industry labels, country values, dates, and missing entries make a layoffs dataset difficult to analyze reliably. This guided project practices a repeatable cleaning sequence while keeping a copy of the original data.",
    process: [
      {
        title: "Stage the raw records",
        text: "Created staging tables and copied the raw layoffs table before applying transformations, preserving the original source for reference.",
      },
      {
        title: "Identify duplicates and standardize fields",
        text: "Used ROW_NUMBER with a multi-column partition to identify duplicate records. Trimmed company names, grouped Crypto industry variants, removed trailing country punctuation, and converted text dates with STR_TO_DATE.",
      },
      {
        title: "Handle missing values explicitly",
        text: "Converted blank industries to NULL and used a same-company self-join to recover an industry where another record provided it. Removed rows missing both layoff count and percentage, then reviewed helper columns.",
      },
    ],
    insights: [
      {
        title: "Define a duplicate carefully",
        text: "A company can appear more than once legitimately. The duplicate check considers location, industry, layoff figures, date, stage, country, and funding together.",
      },
      {
        title: "Clean before comparing",
        text: "Whitespace, punctuation, and category variants can split records that should be grouped together. Standardization makes downstream summaries more consistent.",
      },
      {
        title: "Keep uncertainty visible",
        text: "The self-join assumes a company has a consistent industry classification. Removing records without both layoff measures changes coverage and should be considered before drawing conclusions.",
      },
    ],
    outcome:
      "The repository documents a cleaner staging dataset prepared for downstream exploration. This case study demonstrates the cleaning steps and SQL techniques without claiming a verified row-reduction count or business impact. The bootcamp also contains practice on joins, CTEs, window functions, subqueries, temporary tables, stored procedures, and triggers.",
    limitations:
      "Guided practice following Alex the Analyst, not a client project. Reviewed against Projects/Data Cleaning/readme.md and DataCleaningProject.sql in my Data-Analyst-Bootcamp repository. That repository is private, so a review copy of the learning SQL is provided here. The original script contains iterative restarts and assumes intermediate staging state; it is not a one-command production migration and was not rerun for this portfolio.",
  },
  {
    slug: "ecommerce-customer-insights",
    featured: false,
    title: "From sales trends to better follow-up questions.",
    category: "Python & customer analytics",
    summary:
      "A team business-analytics project exploring 1,000 e-commerce records through data profiling, sales trends, product mix, and customer attributes.",
    context:
      "Academic team project · Clarence Diangco, John Mark Gerozaga & Kyer Ivan Jayme",
    tools: ["Python", "Pandas", "Seaborn", "Excel", "Scikit-learn"],
    image: "/images/ecommerce-dashboard.png",
    imageWidth: 2713,
    imageHeight: 2096,
    imageAlt:
      "Original TaraBytes Excel sales dashboard with revenue, order count, return rate, category and regional comparisons, and a monthly revenue trend.",
    caption:
      "Actual Dashboard worksheet from the team’s Group_11_Dashboard.xlsx, exported read-only through Excel. The saved layout, chart formatting, and current filter state are preserved. Dataset figures describe an academic exercise.",
    gallery: [
      {
        src: "/images/ecommerce-trends.png",
        width: 1424,
        height: 586,
        alt: "Original Python notebook chart comparing monthly revenue, order volume, and average order value, with the partial January 2024 period identified.",
        caption:
          "Additional analysis: original saved output from cell 38 of Group_11_Notebook.ipynb. This supplements the Excel dashboard with the team’s Python trend analysis.",
      },
    ],
    repository:
      "https://github.com/OppenJayme/ecommerce_sales_customer_insights",
    source:
      "https://github.com/OppenJayme/ecommerce_sales_customer_insights/blob/main/Deliverables/Group_11_Notebook.ipynb",
    report:
      "https://github.com/OppenJayme/ecommerce_sales_customer_insights/blob/main/Deliverables/Group_11_Presentation.pdf",
    highlight: {
      value: "1,000 records",
      label: "Dataset documented in the team notebook",
    },
    problem:
      "An e-commerce analysis needs to connect sales trends with the products, regions, and customer attributes behind them. The team project profiles the dataset and investigates descriptive, trend, cross-tabulation, drill-down, and explanatory modeling questions.",
    process: [
      {
        title: "Profile the data and treatment choices",
        text: "Reviewed a 1,000-row, 20-column dataset, including missing age values, cleaned ages, treatment-method fields, regional labels, shipping information, and order dates.",
      },
      {
        title: "Compare meaningful periods and segments",
        text: "Analyzed transaction-value distributions, monthly revenue, regional category performance, and product contribution. Follow-up questions investigated the weakest full month and the strongest region-category combination.",
      },
      {
        title: "Interpret the model in business context",
        text: "The notebook fits a linear model using unit price, quantity, shipping fee, and age. It explicitly treats this as explanatory analysis because transaction value is mathematically related to price and quantity.",
      },
    ],
    insights: [
      {
        title: "Incomplete months need different treatment",
        text: "The committed analysis identifies March 2023 as the weakest full month and November 2023 as the strongest. January 2024 is excluded from peak/trough conclusions because it is a partial month.",
      },
      {
        title: "Product mix explains regional totals",
        text: "Electronics contributes the most revenue across regions in the notebook. North–Electronics is the strongest region-category combination, with laptops contributing the largest share of that segment’s revenue.",
      },
      {
        title: "Predictive fit is not the same as business foresight",
        text: "The relationship between price, quantity, and transaction value is expected. A good fit here is not evidence of demand forecasting accuracy or a causal effect of customer age.",
      },
    ],
    outcome:
      "Team deliverables include a documented notebook with saved charts, an Excel dashboard, a data dictionary, a dataset, and a presentation. The case study highlights the progression from profiling to business questions and follow-up analysis, with team credit throughout.",
    limitations:
      "Academic team work, not an independent client engagement. The notebook names Clarence Diangco, John Mark Gerozaga, and Kyer Ivan Jayme; individual task ownership is not separately documented, so no sole-authorship claim is made. Findings are from the committed outputs; the analysis and missing-value treatment have not been independently rerun.",
  },
  {
    slug: "pizza-sales-analysis",
    featured: false,
    title: "A first sales-reporting workflow, end to end.",
    category: "SQL & Excel reporting",
    summary:
      "A guided sales-analysis project connecting MySQL queries with Excel pivot tables, charts, and a sales dashboard.",
    context: "Guided learning · Data With Tony walkthrough",
    tools: ["MySQL", "Excel", "PivotTables"],
    image: "/images/pizza-sales.png",
    imageWidth: 4771,
    imageHeight: 2683,
    imageAlt:
      "Original pizza sales Excel dashboard from Ivan Jayme’s guided SQL and Excel project.",
    caption:
      "Original dashboard image from the pizza-sales-analysis repository. A guided learning project based on Data With Tony’s walkthrough.",
    repository: "https://github.com/OppenJayme/pizza-sales-analysis",
    highlight: {
      value: "SQL → Excel",
      label: "A complete guided reporting workflow",
    },
    problem:
      "A sample sales dataset needs to be prepared, queried, and summarized so its revenue, order volume, and product-category patterns can be reviewed in a dashboard.",
    process: [
      {
        title: "Prepare and query the sales data",
        text: "Practiced database creation, data cleaning and processing, SQL filtering, joins, aggregation, and WITH syntax using the sample dataset.",
      },
      {
        title: "Bring the results into Excel",
        text: "Connected the reporting workflow to Excel, then used pivot tables and charts to summarize the processed data.",
      },
      {
        title: "Build a readable dashboard",
        text: "Created the committed Excel sales dashboard and documented the learning workflow with my own narrative and formatting.",
      },
    ],
    insights: [
      {
        title: "Keep the question connected to the query",
        text: "Revenue, order volume, and product categories require different groupings. The project practices matching SQL summaries with the reporting question.",
      },
      {
        title: "Carry the analysis into a usable report",
        text: "Pivot tables and charts provide a way to inspect query results without reading the SQL, completing the reporting workflow.",
      },
    ],
    outcome:
      "An Excel sales dashboard and a documented beginner SQL workflow. This supporting project shows the foundation behind my later reporting and BI work; it is not presented as original consulting experience.",
    limitations:
      "Based on the Data With Tony YouTube walkthrough, with my own explanations and formatting, as stated in the repository README. No independently verified commercial findings or business-impact metrics are claimed.",
  },
  {
    slug: "biosphere-museum-system",
    featured: false,
    title: "From draft to museum catalog.",
    category: "Database-backed systems & integration",
    summary:
      "My contribution to a team capstone: specimen cataloging, storage-location workflows, controlled FAQ responses, and limited offline draft synchronization for the USC Biological Museum.",
    context: "Team capstone · Full-stack developer · Assigned module ownership",
    tools: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Supabase",
      "IndexedDB",
    ],
    image: "/images/biosphere-public.png",
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt:
      "BioSphere’s public USC Biological Museum website showing the museum introduction, navigation, and collection previews.",
    caption:
      "The live visitor-facing homepage. Curator cataloging, storage, and administrative workflows require authorized access and are not shown here.",
    repository: "https://github.com/OppenJayme/biosphere-frontend",
    source:
      "https://github.com/OppenJayme/biosphere-frontend/blob/main/docs/offline-specimen-drafts.md",
    live: "https://biosphere.dcism.org/",
    highlight: {
      value: "Catalog → storage",
      label: "My focus within a team-built museum system",
    },
    problem:
      "Museum records need consistent specimen information, clear storage locations, and traceable changes. BioSphere connects those curator workflows with a public museum website. My assigned modules focus on the structured records and system behavior behind that public experience.",
    process: [
      {
        title: "Build cataloging and storage workflows",
        text: "Co-developed searchable specimen records, taxonomy and input-validation workflows, and storage-location management. My commit history includes cataloging save behavior, storage hierarchy guidance, and guarded lot-transfer handling.",
      },
      {
        title: "Keep limited offline work recoverable",
        text: "Contributed device-local specimen caching and new text-only drafts, with synchronization on reconnect. The documented implementation retains failed drafts and uses a stable draft identifier for retries, while the backend remains responsible for authorization and accepted records.",
      },
      {
        title: "Constrain FAQ answers to approved knowledge",
        text: "Contributed the controlled knowledge-based FAQ assistant, including source attribution and clear referrals when an approved answer is unavailable. It is intended to answer from museum-approved material, rather than invent collection information.",
      },
      {
        title: "Work within an explicit team allocation",
        text: "The supplied module-ownership slide also assigns me audit-log and backup/restore management, plus system integration. That is responsibility scope; it is not a claim that every assigned feature has independent production acceptance. Other team members own inventory, reports, visits, access control, and exhibit/QR work.",
      },
    ],
    insights: [
      {
        title: "Location history is part of data quality",
        text: "Storage structure, archived locations, and movement references need consistent handling. My storage changes make active and historical views explicit without treating a visibility filter as an authorization rule.",
      },
      {
        title: "Offline support needs a narrow boundary",
        text: "The documented offline flow supports cached specimen-core viewing and new text-only drafts. It does not promise offline edits to existing records, media, storage quantities, reports, or administrative operations.",
      },
      {
        title: "Reliable records connect this work to analytics",
        text: "Searchable fields, validation, database relationships, and careful synchronization are foundations for useful reporting. This capstone complements my analytics work and longer-term interest in data engineering.",
      },
    ],
    outcome:
      "The public museum frontend is live and available to explore. My CV, module allocation, project documentation, and repository history support the contribution described here. Cataloging, storage, offline drafts, and controlled FAQ behavior are the implementation areas highlighted; no adoption numbers, business uplift, or independent acceptance of every assigned module are claimed.",
    limitations:
      "A collaborative university capstone, not a solo project or a museum client engagement claimed as independent work. Module ownership indicates assigned responsibility, while the linked documentation and commit history provide implementation evidence. Curator features remain protected; this portfolio does not provide credentials, internal records, or curator screenshots.",
  },
];
