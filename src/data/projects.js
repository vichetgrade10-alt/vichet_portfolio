import evSummary from './ev/evSummary.json'
import techvaultPnl from '../assets/projects/techvault-pnl-overview.webp'
import techvaultScenario from '../assets/projects/techvault-scenario-stress-test.webp'
import churnApp from '../assets/projects/churn-prediction-app.webp'

/**
 * ✏️ Add a project by copying one object.
 * - `links`     buttons under the card: { label, href } opens a new tab; no href opens the dashboard.
 * - `images`    optional screenshots (2+ show the left/right arrows).
 * - `dashboard` opens the interactive dashboard modal (see components/sections/Projects.jsx).
 */
export const projects = [
  {
    id: 'churn-prediction',
    title: 'Customer Churn Prediction',
    category: 'Machine Learning',
    description:
      'Final Machine Learning team project on the IBM Telco dataset (7,043 customers): five classifiers compared (Logistic Regression, Decision Tree, Random Forest, SVM, KNN), with Logistic Regression chosen for its recall of 0.79 and ROC-AUC of 0.84. Shipped as a Streamlit app that scores one customer or a whole CSV. My part: the KNN model, encoding, the train/test split, and the demo app and presentation.',
    tags: ['Python', 'scikit-learn', 'Machine Learning', 'Streamlit'],
    images: [churnApp],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/teavpitouever-dotcom/Customer-Churn-Prediction-Group-4' },
    ],
  },
  {
    id: 'techvault-fpa',
    title: 'TechVault FP&A Analytics & Stress Testing',
    category: 'Financial Analytics',
    description:
      'Corporate FP&A case study (Excel → PostgreSQL → Power BI) on a modeled company, 2023–2025: actual vs budget P&L, a net-income variance bridge, department and account drivers, and a cost-shock stress test (+10% costs cuts 2025 net income from $51.1M to $40.9M). Built with demonstration data.',
    tags: ['Power BI', 'DAX', 'PostgreSQL', 'Excel', 'Financial Analytics'],
    images: [techvaultPnl, techvaultScenario],
    dashboard: 'techvault-fpa',
    links: [
      { label: 'Open dashboard' },
      { label: 'View on GitHub', href: 'https://github.com/vichetgrade10-alt/Financial-Project' },
    ],
  },
  {
    id: 'ev-adoption',
    title: 'EV Sales & Adoption Dashboard',
    category: 'Data Visualization',
    description: `Interactive dashboard analysing ${evSummary.records} electric-vehicle sales records from 2023 across ${evSummary.regions} regions and ${evSummary.brands} brands: revenue trends, brand and model performance, customer segments and battery analysis. Originally built in Power BI, recreated here so you can filter and explore it live.`,
    tags: ['Power BI', 'DAX', 'Data Visualization', 'Business Analytics'],
    dashboard: 'ev-adoption',
    links: [{ label: 'Open dashboard' }],
    summary: evSummary,
  },
  {
    id: 'kravan',
    title: 'Data Visualize on Kravan Perfume Shop',
    category: 'Data Visualization',
    description:
      'A data visualization project that turns Kravan Perfume Shop’s business data into clear charts and insights.',
    tags: ['Data Visualization', 'Business Analytics'],
    // images: [], // add screenshot paths to get the arrows carousel
    links: [],
  },
]
