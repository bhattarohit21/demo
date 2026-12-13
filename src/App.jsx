
import { useState } from "react";
import "./App.css";

const initialCourses = [
  { id: 1, name: "Data Structures", code: "CE 201", docs: 2, color: "#e8efff" },
  { id: 2, name: "C++ Programming", code: "CE 202", docs: 1, color: "#e8f6f0" },
  { id: 3, name: "Engineering Mathematics", code: "MATH 201", docs: 1, color: "#fff2df" },
];

const initialDocuments = [
  { id: 1, name: "Data Structures.pdf", course: "Data Structures", pages: 42, size: "2.4 MB" },
  { id: 2, name: "Stack and Queue Notes.pdf", course: "Data Structures", pages: 18, size: "1.2 MB" },
  { id: 3, name: "C++ OOP Notes.pdf", course: "C++ Programming", pages: 35, size: "1.8 MB" },
  { id: 4, name: "Calculus Notes.pdf", course: "Engineering Mathematics", pages: 28, size: "1.5 MB" },
];

const initialChats = [
  "What is a stack?",
  "Explain queue operations",
  "C++ inheritance",
  "What is mathematics?",
];

const initialQuizzes = ["Stack practice", "C++ OOP practice"];

const tools = [
  { name: "Compare PDFs", icon: "⇄", description: "Compare two study documents." },
  { name: "Translate", icon: "文", description: "Translate study notes between English and Nepali." },
  { name: "Handwriting OCR", icon: "✎", description: "Convert handwritten notes into readable text." },
  { name: "Find Tutors", icon: "♙", description: "Discover tutors for your subjects." },
  { name: "Find Books", icon: "▤", description: "Explore useful books for your courses." },
];

const quizQuestions = [
  {
    question: "Which data structure follows the LIFO principle?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    answer: "Stack",
    explanation: "A stack follows Last In, First Out (LIFO).",
  },
  {
    question: "What does the top variable represent in an array-based stack?",
    options: ["First element", "Last inserted element index", "Array size", "Queue front"],
    answer: "Last inserted element index",
    explanation: "The top variable stores the index of the current top element.",
  },
  {
    question: "When does stack overflow occur in an array implementation?",
    options: ["When top = -1", "When the stack is empty", "When top = MAX - 1", "When top = 0"],
    answer: "When top = MAX - 1",
    explanation: "The stack is full when top reaches the last valid array index.",
  },
];

function App() {
  const [page, setPage] = useState("Dashboard");
  const [courses, setCourses] = useState(initialCourses);
  const [documents, setDocuments] = useState(initialDocuments);
  const [chats, setChats] = useState(initialChats);
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your DocuMind study assistant. Select your study documents and ask me anything about them.",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [selectedDocs, setSelectedDocs] = useState(["Data Structures.pdf"]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [showDocPicker, setShowDocPicker] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [difficulty, setDifficulty] = useState("Medium");
  const [selectedCourse, setSelectedCourse] = useState("All Courses");
  const [toolName, setToolName] = useState("");
  const [notice, setNotice] = useState("");

  const notify = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  };

  const navigate = (destination) => {
    setPage(destination);
    setToolName("");
  };

  const sendMessage = () => {
    if (!question.trim()) return;

    const userMessage = { role: "user", text: question.trim() };
    setMessages((previous) => [...previous, userMessage]);
    setChats((previous) => [question.trim(), ...previous].slice(0, 6));
    setQuestion("");

    window.setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "Based on your selected study material, a stack is a linear data structure that follows the LIFO (Last In, First Out) principle. This means the last element inserted is the first one removed.",
          citation: "Data Structures.pdf · Page 12",
        },
      ]);
    }, 650);
  };

  const addFiles = (event) => {
    const files = Array.from(event.target.files || []);
    const pdfs = files.filter((file) => file.type === "application/pdf");

    if (!pdfs.length) {
      notify("Please select PDF files.");
      return;
    }

    const newDocs = pdfs.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      course: selectedCourse === "All Courses" ? "Unassigned" : selectedCourse,
      pages: "—",
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      file,
    }));

    setDocuments((previous) => [...newDocs, ...previous]);
    setUploadedFiles((previous) => [...newDocs, ...previous]);
    notify(`${pdfs.length} PDF file(s) added to the demo.`);
    event.target.value = "";
  };

  const toggleDocument = (name) => {
    setSelectedDocs((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name]
    );
  };

  const generateQuiz = () => {
    setQuizStarted(true);
    setQuizSubmitted(false);
    setQuizAnswers({});
    setQuizzes((previous) => ["Data Structures practice", ...previous].slice(0, 5));
  };

  const score = quizQuestions.filter(
    (item, index) => quizAnswers[index] === item.answer
  ).length;

  const pageTitle = toolName || page;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <div>
            <h2>DocuMind</h2>
            <span>AI Study Workspace</span>
          </div>
        </div>
        <div className="topbar-right">
          <span className="demo-status"><i /> Interactive demo</span>
          <div className="avatar">R</div>
        </div>
      </header>

      <div className="workspace">
        <aside className="left-sidebar">
          <p className="side-heading">WORKSPACE</p>

          {[
            ["Dashboard", "▦"],
            ["Courses", "▣"],
            ["Documents", "▤"],
            ["AI Assistant", "✧"],
            ["Quiz Generator", "☷"],
          ].map(([name, icon]) => (
            <button
              key={name}
              className={`nav-item ${page === name && !toolName ? "active" : ""}`}
              onClick={() => navigate(name)}
            >
              <span>{icon}</span>{name}
            </button>
          ))}

          <div className="side-divider" />
          <p className="side-heading">MORE TOOLS</p>

          {tools.map((tool) => (
            <button
              key={tool.name}
              className={`tool-nav ${toolName === tool.name ? "tool-active" : ""}`}
              onClick={() => {
                setToolName(tool.name);
                setPage("Tools");
              }}
            >
              <span>{tool.icon}</span>{tool.name}
              {["Find Tutors", "Find Books"].includes(tool.name) && (
                <small>NEW</small>
              )}
            </button>
          ))}

          <div className="sidebar-bottom">
            <div className="profile">
              <div className="avatar">R</div>
              <div><strong>Student</strong><span>Kathmandu University</span></div>
            </div>
            <button className="settings-button" onClick={() => notify("Settings will be available in a future version.")}>
              ⚙ Settings
            </button>
          </div>
        </aside>

        <main className="main-content">
          <div className="page-heading">
            <div>
              <span className="breadcrumb">Workspace / {pageTitle}</span>
              <h1>{pageTitle === "Dashboard" ? "Welcome to DocuMind" : pageTitle}</h1>
              <p>
                {page === "Dashboard" && "Your personal AI-powered study workspace."}
                {page === "Courses" && "Organize your subjects and study materials."}
                {page === "Documents" && "All your uploaded study materials in one place."}
                {page === "AI Assistant" && "Ask questions and learn from your own documents."}
                {page === "Quiz Generator" && "Test your knowledge with practice questions."}
                {page === "Tools" && "Explore tools to make studying easier."}
              </p>
            </div>
            {page !== "AI Assistant" && (
              <button className="primary-button" onClick={() => page === "Courses" ? notify("Course creation is available in this demo soon.") : document.getElementById("pdf-upload")?.click()}>
                + {page === "Courses" ? "Add Course" : "Upload PDF"}
              </button>
            )}
          </div>

          <input
            id="pdf-upload"
            type="file"
            accept="application/pdf"
            multiple
            hidden
            onChange={addFiles}
          />

          {page === "Dashboard" && (
            <>
              <section className="hero-banner">
                <div className="hero-copy">
                  <span className="hero-label">YOUR STUDY PARTNER</span>
                  <h2>Learn from your own notes.</h2>
                  <p>Upload, understand, compare and practice with your study materials.</p>
                  <button onClick={() => navigate("AI Assistant")}>Start learning <span>→</span></button>
                </div>
                <div className="hero-art">✧</div>
              </section>

              <section className="stats-grid">
                <div className="stat-card"><span>My Courses</span><strong>{courses.length}</strong><small>Organized subjects</small></div>
                <div className="stat-card"><span>My Documents</span><strong>{documents.length}</strong><small>Study materials</small></div>
                <div className="stat-card"><span>Recent Chats</span><strong>{chats.length}</strong><small>Learning conversations</small></div>
              </section>

              <section className="content-section">
                <div className="section-title"><h2>Your workspace</h2><button onClick={() => navigate("Courses")}>View all →</button></div>
                <div className="course-grid">
                  {courses.map((course) => (
                    <button className="course-card" key={course.id} onClick={() => { setSelectedCourse(course.name); navigate("Documents"); }}>
                      <div className="course-icon" style={{ background: course.color }}>▤</div>
                      <span>{course.code}</span>
                      <h3>{course.name}</h3>
                      <small>{course.docs} study documents</small>
                    </button>
                  ))}
                </div>
              </section>

              <section className="content-section">
                <div className="section-title"><h2>Quick actions</h2></div>
                <div className="quick-grid">
                  {[
                    ["My Courses", "▣", "Courses"],
                    ["My Documents", "▤", "Documents"],
                    ["AI Assistant", "✧", "AI Assistant"],
                    ["Quiz Generator", "☷", "Quiz Generator"],
                  ].map(([label, icon, destination]) => (
                    <button className="quick-action" key={label} onClick={() => navigate(destination)}>
                      <span>{icon}</span>{label}<b>→</b>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}

          {page === "Courses" && (
            <section className="content-section">
              <div className="section-title"><h2>My subjects</h2><span>{courses.length} courses</span></div>
              <div className="course-grid">
                {courses.map((course) => (
                  <button className="course-card" key={course.id} onClick={() => { setSelectedCourse(course.name); navigate("Documents"); }}>
                    <div className="course-icon" style={{ background: course.color }}>▤</div>
                    <span>{course.code}</span>
                    <h3>{course.name}</h3>
                    <small>{course.docs} study documents</small>
                    <div className="card-link">View materials →</div>
                  </button>
                ))}
              </div>
              <div className="info-note">This is a sample course workspace. Course creation and management will be connected to the backend later.</div>
            </section>
          )}

          {page === "Documents" && (
            <section className="content-section">
              <div className="document-toolbar">
                <div>
                  <h2>Study materials</h2>
                  <p>{documents.length} documents in your workspace</p>
                </div>
                <select value={selectedCourse} onChange={(event) => setSelectedCourse(event.target.value)}>
                  <option>All Courses</option>
                  {courses.map((course) => <option key={course.id}>{course.name}</option>)}
                </select>
              </div>
              <div className="document-list">
                {documents.filter((doc) => selectedCourse === "All Courses" || doc.course === selectedCourse).map((doc) => (
                  <div className="document-row" key={doc.id}>
                    <div className="pdf-icon">PDF</div>
                    <div className="document-info"><strong>{doc.name}</strong><span>{doc.course} · {doc.pages} pages · {doc.size}</span></div>
                    <button onClick={() => { setSelectedDocs([doc.name]); navigate("AI Assistant"); }}>Ask AI →</button>
                  </div>
                ))}
                {documents.length === 0 && <div className="empty-state">No documents yet. Upload your first PDF.</div>}
              </div>
              <button className="upload-large" onClick={() => document.getElementById("pdf-upload")?.click()}>＋ Upload study PDF</button>
              <p className="helper-text">PDFs are added locally for this demo. Document understanding requires a future backend connection.</p>
            </section>
          )}

          {page === "AI Assistant" && (
            <section className="chat-panel">
              <div className="chat-toolbar">
                <div><strong>Document Assistant</strong><span>Answers based on selected study materials</span></div>
                <button onClick={() => setMessages([{ role: "assistant", text: "New conversation started. What would you like to learn?" }])}>＋ New chat</button>
              </div>

              <div className="chat-messages">
                {messages.map((message, index) => (
                  <div className={`message ${message.role}`} key={index}>
                    <div className="message-avatar">{message.role === "assistant" ? "D" : "R"}</div>
                    <div className="message-body">
                      <strong>{message.role === "assistant" ? "DocuMind AI" : "You"}</strong>
                      <p>{message.text}</p>
                      {message.citation && <button className="citation" onClick={() => notify("Sample citation: Page 12 of Data Structures.pdf.")}>▤ {message.citation} ↗</button>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="chat-composer">
                <div className="selected-docs">
                  <button onClick={() => setShowDocPicker(!showDocPicker)}>▤ Select documents ({selectedDocs.length})⌄</button>
                  {selectedDocs.map((doc) => <span key={doc}>{doc}</span>)}
                </div>
                {showDocPicker && (
                  <div className="doc-picker">
                    {documents.map((doc) => (
                      <label key={doc.id}>
                        <input type="checkbox" checked={selectedDocs.includes(doc.name)} onChange={() => toggleDocument(doc.name)} />
                        {doc.name}
                      </label>
                    ))}
                  </div>
                )}
                <div className="input-row">
                  <button className="attach-button" title="Upload PDF" onClick={() => document.getElementById("pdf-upload")?.click()}>＋</button>
                  <input value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => event.key === "Enter" && sendMessage()} placeholder="Ask a question about your study materials..." />
                  <button className="send-button" onClick={sendMessage}>↑</button>
                </div>
                <div className="composer-footer">AI answers are sample responses for this frontend demo.</div>
              </div>
            </section>
          )}

          {page === "Quiz Generator" && (
            <section className="content-section quiz-section">
              {!quizStarted ? (
                <div className="quiz-setup">
                  <div className="quiz-icon">☷</div>
                  <h2>Create a practice quiz</h2>
                  <p>Choose your study material and difficulty to begin.</p>
                  <label>Course or document</label>
                  <select value={selectedCourse} onChange={(event) => setSelectedCourse(event.target.value)}>
                    <option>All Courses</option>
                    {courses.map((course) => <option key={course.id}>{course.name}</option>)}
                  </select>
                  <label>Difficulty</label>
                  <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                    <option>Easy</option><option>Medium</option><option>Hard</option>
                  </select>
                  <button className="primary-button full-button" onClick={generateQuiz}>Generate practice quiz →</button>
                  <small>Sample questions for demonstration only.</small>
                </div>
              ) : (
                <div className="quiz-questions">
                  <div className="quiz-progress"><span>Data Structures · {difficulty}</span><span>{Object.keys(quizAnswers).length}/{quizQuestions.length} answered</span></div>
                  <h2>Practice quiz</h2>
                  {quizQuestions.map((item, index) => (
                    <div className="question-card" key={index}>
                      <h3>{index + 1}. {item.question}</h3>
                      {item.options.map((option) => (
                        <label className={`answer-option ${quizAnswers[index] === option ? "chosen" : ""}`} key={option}>
                          <input type="radio" name={`question-${index}`} checked={quizAnswers[index] === option} disabled={quizSubmitted} onChange={() => setQuizAnswers((previous) => ({ ...previous, [index]: option }))} />
                          {option}
                        </label>
                      ))}
                      {quizSubmitted && <p className={quizAnswers[index] === item.answer ? "correct-answer" : "wrong-answer"}>{quizAnswers[index] === item.answer ? "Correct!" : `Correct answer: ${item.answer}.`} {item.explanation}</p>}
                    </div>
                  ))}
                  {!quizSubmitted ? <button className="primary-button" onClick={() => setQuizSubmitted(true)}>Submit answers</button> : <div className="score-card"><strong>Your score: {score}/{quizQuestions.length}</strong><button onClick={() => setQuizStarted(false)}>Create another quiz</button></div>}
                </div>
              )}
            </section>
          )}

          {page === "Tools" && (
            <section className="content-section">
              {tools.filter((tool) => tool.name === toolName).map((tool) => (
                <div className="tool-detail" key={tool.name}>
                  <div className="tool-detail-icon">{tool.icon}</div>
                  <h2>{tool.name}</h2>
                  <p>{tool.description}</p>
                  <span className="coming-soon">Coming soon</span>
                  <p className="helper-text">This feature is part of the DocuMind project proposal and will be implemented in a future version.</p>
                  <button className="secondary-button" onClick={() => navigate("Dashboard")}>← Back to dashboard</button>
                </div>
              ))}
            </section>
          )}
        </main>

        <aside className="right-sidebar">
          <h3>Recents</h3>
          <div className="recent-group">
            <span>RECENT CHATS</span>
            {chats.slice(0, 5).map((chat, index) => (
              <button key={`${chat}-${index}`} onClick={() => navigate("AI Assistant")}>◌ {chat}</button>
            ))}
          </div>
          <div className="recent-group">
            <span>RECENT FILES</span>
            {documents.slice(0, 4).map((doc) => (
              <button key={doc.id} onClick={() => navigate("Documents")}>▤ {doc.name}</button>
            ))}
          </div>
          <div className="recent-group">
            <span>RECENT QUIZ</span>
            {quizzes.slice(0, 4).map((quiz, index) => (
              <button key={`${quiz}-${index}`} onClick={() => navigate("Quiz Generator")}>☷ {quiz}</button>
            ))}
          </div>
          <div className="recent-tip">Your recent learning activity appears here.</div>
        </aside>
      </div>

      {notice && <div className="toast">{notice}</div>}
      <footer className="app-footer">DocuMind · Interactive frontend concept · Sample data only</footer>
    </div>
  );
}

export default App;
