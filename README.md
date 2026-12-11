# Janaseva – Income Certificate Workflow Management System

Janaseva is a government workflow management application designed to help government officers manage and process Income Certificate applications digitally.

The application provides a centralized dashboard, structured application workflow, AI-assisted guidance, officer-controlled decisions, and application history.

## Live Application

**Live Demo:** https://janaseva-client-six.vercel.app/

**Backend Repository:** https://github.com/sumansreedharan/janaseva-server

## Problem Statement

Income Certificate applications often require multiple verification and approval steps before a final decision can be made.

When applications are handled through paper files or disconnected systems, officers may face challenges such as:

- Difficulty tracking pending applications.
- Delays in reviewing applicant information and supporting documents.
- Limited visibility into the current processing stage.
- Difficulty identifying applications that need immediate attention.
- Lack of a centralized application history.

These challenges can affect government officers responsible for processing applications and citizens waiting for their certificates.

## Proposed Solution

Janaseva provides a centralized digital workspace where government officers can manage Income Certificate applications throughout their processing lifecycle.

The application allows officers to:

- View application statistics and pending applications.
- Identify applications by their current status and processing stage.
- Create new applications.
- Review individual application details.
- Receive AI-assisted guidance at different workflow stages.
- Advance applications through the defined workflow.
- Approve, reject, or return applications.
- Review the history of actions performed on each application.

The officer remains responsible for every decision. AI assistance is intended to support the officer, not replace their judgment.

## Application Workflow

Each application follows four processing stages:

### 1. Document Review

The officer reviews the applicant's submitted information and supporting documents.

AI assistance can help summarize the available application information and highlight points that may need attention.

### 2. Field Verification

The application moves to field verification, where the officer can review the verification information and identify details that require further checking.

AI assistance provides contextual guidance to support the review.

### 3. Recommendation

The officer reviews the available information and prepares a recommendation based on the preceding stages.

AI assistance can help organize relevant observations and highlight considerations for the recommendation.

### 4. Final Decision

The application reaches the final decision stage.

The authorized officer makes the final decision:

- **Approve:** Approves the application.
- **Reject:** Rejects the application with remarks.
- **Return:** Returns the application for further review, with remarks.

The system records workflow actions and remarks in the application history.

## AI Assistance

Janaseva integrates Google's Gemini AI to provide stage-specific assistance.

AI assistance is available throughout the workflow:

- Document Review: Helps summarize application information and identify details requiring attention.
- Field Verification: Provides guidance on verification considerations.
- Recommendation: Helps organize observations and recommendation considerations.
- Final Decision: Provides contextual assistance for the final review.

AI-generated responses are advisory. They do not automatically approve or reject applications.

The government officer retains full control and makes the final decision.

## Measuring Expected Impact

The application's impact should be evaluated using measurable operational indicators.

| Metric | How it can be measured | Expected benefit |
|---|---|---|
| Application processing time | Average time between submission and final decision | Identify opportunities to reduce delays |
| Pending applications | Number of applications awaiting action | Improve workload visibility |
| Stage-wise processing time | Average time spent at each workflow stage | Identify bottlenecks |
| Returned applications | Number and percentage of applications returned | Understand common review gaps |
| Application history completeness | Percentage of applications with recorded workflow actions | Improve accountability |
| AI assistance usage | Number of AI assistance requests at each stage | Understand how officers use AI support |

These are proposed evaluation metrics. Actual improvements would need to be measured through a pilot with government officers and real workflow data.

The solution is expected to help because it centralizes application information, makes processing stages visible, records officer actions, and provides contextual assistance without removing human decision-making.

## Main Technical Decisions

| Technology | Purpose |
|---|---|
| Next.js | Frontend application framework |
| React.js | Component-based user interface |
| TypeScript | Type safety and maintainability |
| Tailwind CSS | Responsive UI styling |
| Context API | Application-wide language state |
| REST API | Communication with the backend |
| Session Storage | Client-side authentication token storage |

### Other implementation decisions

- Used a component-based frontend structure.
- Separated frontend and backend into independent repositories.
- Integrated the backend through REST API endpoints.
- Implemented protected application pages using authentication.
- Added English and Kannada language switching on the dashboard.
- Used confirmation dialogs for important officer actions.
- Displayed application status, current workflow stage, and history to support transparency.

## Local Setup

### Prerequisites

- Node.js
- npm
- Git
- Running Janaseva backend

### 1. Clone the repository

```bash
git clone https://github.com/sumansreedharan/janaseva-client
cd janaseva-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

This URL should point to the running backend API.

### 4. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

### 5. Production build

```bash
npm run build
```

## Backend Integration

The frontend communicates with the Janaseva backend for:

- Officer authentication.
- Application listing and creation.
- Application details.
- Workflow stage transitions.
- Officer decisions.
- Application history.
- AI assistance.

See the backend repository for API and database setup instructions.

**Backend Repository:** [Add the janaseva-server GitHub URL]

## Deployment

- Frontend hosting: Vercel
- Backend hosting: Render
- Database: PostgreSQL hosted on Neon

The deployed frontend communicates with the production backend through the configured API URL.

## Important Note

This project was developed as part of a technical assessment. It demonstrates a proposed digital workflow for Income Certificate application processing.

The workflow and AI assistance are intended to support government officers. Final administrative decisions remain under human control.