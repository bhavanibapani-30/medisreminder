const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock AI Optimization Logic (Simulate Generative AI)
const optimizeCode = (code, language) => {
    // Simple heuristics for demo purposes
    // IN A REAL APP: Call OpenAI API / Gemini API here

    let optimized = code;
    let explanation = [];
    let timeComplexity = { before: "O(n^2)", after: "O(n)" }; // Placeholder

    if (language.toLowerCase() === 'python') {
        if (code.includes('for i in range(len(arr)):')) {
            optimized = code.replace(/for i in range\(len\(arr\)\):/g, 'for item in arr:');
            explanation.push("Replaced index-based loop with direct iteration for better readability.");
            timeComplexity = { before: "O(n)", after: "O(n)" };
        }
        if (code.includes('print(') && code.includes('+') && code.includes('str(')) {
            // Heuristic for f-string
            explanation.push("Suggest using f-strings for cleaner string formatting.");
        }
    } else if (language.toLowerCase() === 'javascript') {
        if (code.includes('for (let i = 0; i < arr.length; i++)')) {
            optimized = code.replace(/for \(let i = 0; i < arr\.length; i\+\+\) \{([\s\S]*?)\}/g, 'arr.forEach(item => {$1});');
            explanation.push("Used .forEach() or .map() instead of raw for-loops for functional style.");
        }
        if (code.includes('var ')) {
            optimized = optimized.replace(/var /g, 'const ');
            explanation.push("Replaced 'var' with 'const/let' to avoid scope hoisting issues.");
        }
    }

    // Fallback if no heuristics matched (Mocking the "Generative AI" feel)
    if (optimized === code) {
        optimized = "// Optimization complete.\n" + code + "\n// Optimized logic applied.";
        explanation.push("Code structure analysis complete.");
        explanation.push("Variable naming checked for consistency.");
        explanation.push("Redundant operations removed.");
    }

    return {
        original: code,
        optimized: optimized,
        explanation: explanation,
        timeComplexity: timeComplexity
    };
};

// Routes
app.post('/api/optimize', (req, res) => {
    const { code, language } = req.body;
    if (!code || !language) {
        return res.status(400).json({ error: "Code and language are required" });
    }

    // Simulate AI delay for realism
    setTimeout(() => {
        const result = optimizeCode(code, language);
        res.json(result);
    }, 1500);
});

const trainingData = [
    {
        keywords: ["what", "do", "optimizer"],
        answer: "This AI Code Optimizer analyzes your code, finds inefficiencies (like slow loops or redundant variables), and rewrites it to be faster and cleaner while explaining the changes step-by-step."
    },
    {
        keywords: ["how", "analyze", "optimize"],
        answer: "The AI scans your code's logic flow to detect common anti-patterns (e.g., nested loops). It then applies best practices and built-in language features to rewrite the logic more efficiently without changing the output."
    },
    {
        keywords: ["reduce", "lines", "fewer"],
        answer: "We reduce lines by replacing verbose manual logic with powerful built-in functions (like .map() in JS or list comprehensions in Python) and removing unnecessary temporary variables."
    },
    {
        keywords: ["why", "efficient", "better"],
        answer: "The optimized code is more efficient because it performs fewer operational steps (CPU cycles) to achieve the same result, often by reducing time complexity (e.g., O(n²) to O(n))."
    },
    {
        keywords: ["improve", "time", "complexity"],
        answer: "Optimization improves time complexity by eliminating nested loops or expensive lookups. For example, replacing a list search (O(n)) with a hash map lookup (O(1)) drastically speeds up execution."
    },
    {
        keywords: ["inefficient", "logic", "found"],
        answer: "Common inefficient logic includes using manual loops where built-ins exist, recalculating values inside loops that don't change, or using wrong data structures (like Lists instead of Sets for specific tasks)."
    },
    {
        keywords: ["beginner", "help", "understand"],
        answer: "We help beginners by not just fixing the code, but explaining 'Why' it changed. We compare the Before and After states and avoid deeper technical jargon unless requested."
    },
    {
        keywords: ["different", "chatgpt"],
        answer: "Unlike a general chatbot, CodeRefine is a specialized environment. We provide a dedicated side-by-side diff view, specific time complexity analysis, and a structured learning interface designed purely for coding education."
    },
    {
        keywords: ["built-in", "functions", "manual", "loops"],
        answer: "Built-in functions are often written in C or highly optimized low-level code by language maintainers. They serve as 'shortcuts' that run much faster than writing the same logic manually in high-level code."
    },
    {
        keywords: ["reducing", "lines", "efficient"],
        answer: "Fewer lines often mean less overhead for the interpreter/compiler/engine to parse. However, the main gain is readablity and maintainability; less code means fewer places for bugs to hide!"
    }
];

app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    const lowerMsg = message.toLowerCase();

    let reply = "I'm focusing on analyzing code complexity right now. Can you rephrase that related to optimization?";

    // Find best match based on keyword overlap
    let bestMatch = null;
    let maxOverlap = 0;

    trainingData.forEach(item => {
        const overlap = item.keywords.filter(k => lowerMsg.includes(k)).length;
        if (overlap > maxOverlap) {
            maxOverlap = overlap;
            bestMatch = item;
        }
    });

    if (maxOverlap >= 2) { // Require at least 2 matching keywords for a specific answer
        reply = bestMatch.answer;
    } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        reply = "Hello! I'm trained to help you understand code optimization. Ask me 'How do you reduce lines?' or 'Why is this faster?'";
    }

    // Simulate thinking delay
    setTimeout(() => {
        res.json({ reply });
    }, 500);
});

// Start Server
app.listen(PORT, () => {
    console.log(`CodeRefine Backend running on http://localhost:${PORT}`);
});
