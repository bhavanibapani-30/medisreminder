# CodeRefine - AI Code Optimizer

CodeRefine is a generative AI-powered code review and optimization engine designed to act as your pair programmer.

## 🚀 Features

- **Code Analysis**: Identifies inefficiencies in multiple languages (JS, Python, Java, etc.).
- **Optimization**: Automatically refactors code for performance and readability.
- **Visual Diff**: See original vs. optimized code side-by-side (conceptual).
- **Complexity Analysis**: Displays time complexity changes (e.g., O(n^2) -> O(n)).
- **AI Assistant**: Built-in chatbot to explain the "Why" behind every change.

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3 (Custom Design System), JavaScript (Vanilla)
- **Backend**: Node.js, Express
- **API**: Custom REST API simulating GenAI responses.

## 📦 Installation & Run

1. **Clone the repo**
   ```bash
   git clone <your-repo-url>
   cd CodeRefine
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm start
   ```
   *Server runs on http://localhost:3000*

3. **Run Frontend**
   - Simply open `frontend/index.html` in your browser.
   - Or use VS Code Live Server for the best experience.

## 🌟 Usage

1. Paste your code in the left panel.
2. Select the language.
3. Click "Optimize Code".
4. Review the cleaner, faster code and the explanation below.
5. Use the Chatbot in the corner if you have questions!
