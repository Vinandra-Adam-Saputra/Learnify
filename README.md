<div align="center">
<img width="1200" height="475" alt="Learnify Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Learnify - AI-Powered Learning Assistant

**Learnify** is an intelligent learning platform that transforms any content into personalized learning experiences using AI. The application leverages Google's Gemini AI to automatically generate summaries, interactive lessons, quizzes, and provides an AI-powered tutor for enhanced learning.

## 🌟 Features

- **Smart Content Analysis**: Paste text or upload documents (TXT, PDF, DOCX) to instantly generate learning materials
- **AI-Generated Learning Modules**: Automatic creation of summaries, lessons, and quizzes from any content
- **Interactive Lessons**: Micro-lesson cards with key concepts, topics, summaries, and examples
- **Adaptive Quizzes**: 5-10 questions with varying difficulty levels (basic, intermediate, advanced)
- **AI Tutor Chat**: Real-time Q&A with an AI tutor knowledgeable about your learning material
- **Dual Language Support**: Automatically detects and works with both English and Indonesian content
- **Modern UI**: Clean, responsive interface with dark/light mode support

## 🔄 Application Flow

1. **Content Input**: Users can either paste text directly or upload files (TXT, PDF, DOCX)
2. **AI Processing**: The system sends the content to Gemini AI for analysis and learning material generation
3. **Material Generation**: AI creates:
   - A comprehensive summary of the content
   - 3-5 micro-lesson cards with titles, topics, summaries, and examples
   - 5-10 quiz questions with multiple choices and difficulty levels
4. **Interactive Learning Dashboard**: Users can explore:
   - Content summary
   - Interactive lessons with visual cards
   - Practice quizzes with instant feedback
   - AI tutor for asking questions about the material
5. **AI Tutor Interaction**: Users can ask questions about the content and receive context-aware answers

## 🛠️ Technologies Used

- **Frontend**: React 19 (TypeScript) with Vite build system
- **Styling**: Tailwind CSS with responsive design and dark mode
- **AI Integration**: Google Gemini API (gemini-2.5-flash) with structured JSON responses
- **UI Components**: Lucide React icons and Framer Motion for animations
- **Document Processing**: Mammoth for Word document extraction
- **File Types Supported**: TXT, PDF, DOCX with automatic text extraction
- **State Management**: React hooks (useState, useEffect, useCallback, useMemo)

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 16 or higher)
- **Google Gemini API Key**

### Installation & Setup

1. **Clone or download** the repository to your local machine

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the project root and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the application**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
learnify/
├── components/           # React UI components
│   ├── ChatTutor.tsx     # AI tutor chat interface
│   ├── ContentInput.tsx  # Text input and file upload
│   ├── Header.tsx        # Application header
│   └── LearningDashboard.tsx # Main dashboard layout
├── services/             # API and external service integrations
│   └── geminiService.ts  # Gemini AI integration
├── App.tsx              # Main application component
├── types.ts             # TypeScript type definitions
├── package.json         # Project dependencies and scripts
└── README.md            # This file
```

## 📋 Components Overview

- **Header**: Application branding and navigation
- **ContentInput**: Handles both text pasting and file upload with drag-and-drop support
- **LearningDashboard**: Main interface with tabs for summary, lessons, quiz, and tutor
- **ChatTutor**: Real-time AI tutoring interface with message history
- **LessonCardView**: Display of micro-lesson cards with key information
- **QuizView**: Interactive quiz interface with questions and answer options

## 🎯 Learning Experience

Learnify transforms passive reading into active learning by:

1. **Summarizing** content to capture key points
2. **Structuring** information into digestible lessons
3. **Testing** knowledge through adaptive quizzes
4. **Providing** an always-available AI tutor for clarification

## 🔧 Customization

The application includes several configurable elements:

- **Bot Name**: Change the AI tutor's name in `App.tsx` (BOT_CONFIG.name)
- **Supported File Types**: Modify in `ContentInput.tsx`
- **AI Model**: Update in `geminiService.ts` and `ChatTutor.tsx`
- **UI Colors**: Adjust in Tailwind CSS classes

## 🤖 AI Integration Details

- **Model Used**: Gemini 2.5 Flash for fast, accurate responses
- **Structured Output**: JSON schema ensures consistent learning material format
- **Language Detection**: Automatic detection of English/Indonesian content
- **Context Awareness**: AI tutor maintains context based on the original content

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Google Gemini API for powering the AI capabilities
- React and Vite for the modern development experience
- Lucide React for beautiful icons
- Framer Motion for smooth animations
