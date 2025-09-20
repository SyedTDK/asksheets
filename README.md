# Data Concierge - AI-Powered Data Analysis Platform

A modern web application where AI agents act as personal "concierges" for your data. Instead of manually digging through multiple spreadsheets, databases, or dashboards, you can ask natural language queries and let AI agents collaborate to generate answers, create visualizations, and automate follow-ups.

## 🚀 Features

### Core Functionality
- **Natural Language Queries**: Ask questions about your data in plain English
- **AI Agent Collaboration**: Multiple specialized agents work together to process your requests
- **Multi-Source Data Integration**: Connect Google Sheets, Excel, Notion, Airtable, and databases
- **Real-time Analytics**: Interactive charts and visualizations
- **Automated Reporting**: Generate and schedule reports automatically
- **Query History**: Track and manage all your data queries

### AI Agents
- **Data Retriever Agent**: Finds and cleans relevant data from connected sources
- **Analyst Agent**: Runs calculations, creates summaries, and builds charts
- **Report Agent**: Generates user-friendly reports and dashboards
- **Automation Agent**: Sets up alerts and schedules repetitive queries

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons
- **Recharts** - Data visualization library

### Backend (Planned)
- **FastAPI** - Python web framework
- **LangChain** - AI agent orchestration
- **PostgreSQL** - Primary database
- **Redis** - Caching and session storage
- **Docker** - Containerization

### Integrations (Planned)
- Google Sheets API
- Microsoft Excel Online API
- Notion API
- Airtable API
- PostgreSQL/MySQL databases
- Slack/Email notifications

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   AI Agents     │
│   (Next.js)     │◄──►│   (FastAPI)     │◄──►│   (LangChain)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   UI Components │    │   Data Sources  │    │   LLM Services  │
│   - Chat        │    │   - Google API  │    │   - OpenAI      │
│   - Analytics   │    │   - Database    │    │   - Claude      │
│   - Reports     │    │   - File Upload │    │   - Local LLM   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd data-concierge
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Usage

### Dashboard
- View key metrics and data overview
- Quick access to recent activities
- Monitor connected data sources

### Chat Interface
- Ask natural language questions about your data
- Watch AI agents collaborate in real-time
- View query results and visualizations

### Data Sources
- Connect to various data sources
- Manage data source configurations
- Monitor connection status and sync times

### Query History
- Browse past queries and results
- Filter and search through history
- Export query results

### Analytics
- Interactive charts and visualizations
- Key performance indicators
- Export analytics data

### Reports
- Generate comprehensive reports
- Schedule automated report generation
- Share reports with team members

## 🔧 Development

### Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── chat/              # Chat interface
│   ├── sources/           # Data sources management
│   ├── history/           # Query history
│   ├── reports/           # Reports management
│   └── analytics/         # Analytics dashboard
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── chat-interface.tsx
│   ├── data-sources.tsx
│   ├── query-history.tsx
│   └── dashboard.tsx
└── lib/                  # Utility functions
    └── utils.ts
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Roadmap

### Phase 1: Frontend Foundation ✅
- [x] Next.js application setup
- [x] UI component library
- [x] Navigation and routing
- [x] Dashboard and analytics pages
- [x] Chat interface mockup
- [x] Data sources management UI

### Phase 2: Backend Integration
- [ ] FastAPI backend setup
- [ ] Database schema design
- [ ] Authentication system
- [ ] API endpoints for data operations

### Phase 3: AI Agent System
- [ ] LangChain integration
- [ ] Agent orchestration
- [ ] Natural language processing
- [ ] Query interpretation and execution

### Phase 4: Data Integrations
- [ ] Google Sheets API integration
- [ ] Database connections
- [ ] File upload handling
- [ ] Real-time data synchronization

### Phase 5: Advanced Features
- [ ] Automated report generation
- [ ] Scheduled queries
- [ ] Team collaboration features
- [ ] Advanced analytics and ML insights

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS
- [Radix UI](https://www.radix-ui.com/) for accessible components
- [Lucide](https://lucide.dev/) for beautiful icons
- [Recharts](https://recharts.org/) for data visualization

---

**Data Concierge** - Transform your data into insights with AI agents that act as your personal data concierge. 🚀