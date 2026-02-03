# C64V - CV & Job Description Matching

An AI-powered application for matching CVs with job descriptions across multiple dimensions.
The minimalist interface and CV context inspired the C64V (Commodore 64 Vision) naming.

## ✨ Overview

C64V uses AI to analyze and match candidates with job opportunities across six critical dimensions:
role, seniority, skills, tasks, domain, and culture.
This multi-dimensional approach provides more nuanced and accurate matching than traditional keyword-based systems.

## 🎯 Key Features

- **Multi-dimensional matching**: Evaluates candidates across 6 distinct dimensions for comprehensive assessment
- **AI normalization**: Automatically standardizes CV and job description formats for consistent analysis
- **Customizable prompts**: Configure system and user prompts for each matching dimension
- **Customizable inputs**: Edit the normalization results which are then fed into the matching prompts
- **Weighted scoring**: Adjust dimension weights to calculate personalized overall matching scores
- **Experiment tracking**: Store and compare different matching experiments with Supabase

## 📐 Architecture

### Matching Dimensions

The application evaluates matches across six dimensions:

1. **Role** - Job title and position alignment
2. **Seniority** - Experience level and career stage
3. **Skills** - Technical and soft skills matching
4. **Tasks** - Day-to-day responsibilities alignment
5. **Domain** - Industry and sector expertise
6. **Culture** - Values and work environment fit

### Tech Stack

- **Frontend & Backend**: Next.js (React framework)
- **AI/LLM**: OpenAI models via Langchain
- **Database**: Supabase (PostgreSQL)
- **Package Manager**: pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm package manager
- OpenAI API key
- Supabase account and project

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd c64v
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env .env.local
   ```

4. **Edit `.env.local` with your credentials**

   ```env
   OPENAI_API_KEY=your_openai_api_key
   NEXT_PUBLIC_SUPABASE_URL=https://1a2b3c4d5f6g.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=sb_publishable_...
   ```

5. **Run the development server**

   ```bash
   pnpm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage Guide

### Workflow

1. **Input Phase**: Provide the following documents:

   - Candidate CV
   - Job description
   - Company summary

2. **Normalization Phase**: The system automatically normalizes all inputs to create standardized data for the six matching dimensions

3. **Prompt Configuration**: Define custom system and user prompts for each dimension to tailor the matching criteria

4. **Matching Execution**: Run the AI matching algorithm for each dimension independently

5. **Score Calculation**: Configure dimension weights and generate the final overall matching score based on your priorities

## 🗂️ Project Structure

```
c64v/
├── app/              # Next.js app directory
├── components/       # React components
├── utils/              # Utility functions and helpers
├── public/           # Static assets
└── .env.local        # Environment variables (not committed)
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

[MIT License](./LICENSE)

## 🐛 Issues & Support

If you encounter any issues or have questions, please [open an issue](link-to-issues) on GitHub.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [OpenAI](https://openai.com/)
- Data storage by [Supabase](https://supabase.com/)
- AI orchestration via [Langchain](https://langchain.com/)
