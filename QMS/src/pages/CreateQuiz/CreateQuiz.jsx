import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Navbar,
  Nav,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./CreateQuiz.css"; // Custom CSS file

const CreateQuiz = () => {
  const navigate = useNavigate();
  const [quizName, setQuizName] = useState("");
  const [numQuestions, setNumQuestions] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [showQuestions, setShowQuestions] = useState(false);

  const addQuestion = () => {
    if (questions.length < numQuestions) {
      setQuestions([
        ...questions,
        { text: "", options: ["", "", "", ""], rightAnswer: "" },
      ]);
    }
  };

  const handleQuestionChange = (index, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index].text = value;
    setQuestions(updatedQuestions);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options[optIndex] = value;
    setQuestions(updatedQuestions);
  };

  const handleRightAnswerChange = (qIndex, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].rightAnswer = value;
    setQuestions(updatedQuestions);
  };

  const handleCreateQuiz = () => {
    if (quizName && numQuestions > 0) {
      setShowQuestions(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");

  };
  return (
    <>
      {/* Navbar */}
      <Navbar
        bg="dark"
        variant="dark"
        expand="lg"
        className="shadow sticky-top"
      >
        <Container>
          <Navbar.Brand
            onClick={() => navigate("/admin/Dashboard")}
            style={{ cursor: "pointer" }}
          >
            Admin Portal
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link onClick={() => navigate("/admin/resultList")}>
                Results
              </Nav.Link>
              <Nav.Link onClick={() => navigate("/admin/quizlist")}>
                Quizzes
              </Nav.Link>
              <Nav.Link onClick={() => navigate("/admin/Dashboard")}>
                Dashboard
              </Nav.Link>
            </Nav>
            <Button variant="outline-light" onClick={handleLogout}>
              Logout
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Background */}
      <div className="quiz-page-background">
        <Container>
          <h2 className="text-center page-title">Create a New Quiz</h2>
          <Card className="mb-4 quiz-card shadow">
            <Card.Body>
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="form-label-custom">
                        Quiz Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter quiz name"
                        value={quizName}
                        onChange={(e) => setQuizName(e.target.value)}
                        className="form-control-custom"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="form-label-custom">
                        Number of Questions
                      </Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="Enter number of questions"
                        value={numQuestions}
                        onChange={(e) => setNumQuestions(e.target.value)}
                        min="1"
                        className="form-control-custom"
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <div className="text-center">
                  <Button
                    variant="primary"
                    className="create-btn"
                    onClick={handleCreateQuiz}
                    disabled={showQuestions}
                  >
                    Create Quiz
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          {/* Add Questions Section */}
          {showQuestions && (
            <>
              {questions.map((q, index) => (
                <Card className="mb-3 question-card shadow-sm" key={index}>
                  <Card.Body>
                    <h5 className="question-title">Question {index + 1}</h5>
                    <Form.Group className="mb-2">
                      <Form.Control
                        type="text"
                        placeholder="Enter question"
                        value={q.text}
                        onChange={(e) =>
                          handleQuestionChange(index, e.target.value)
                        }
                        className="form-control-custom"
                      />
                    </Form.Group>

                    {/* Options */}
                    {q.options.map((opt, optIndex) => (
                      <Form.Group className="mb-2" key={optIndex}>
                        <Form.Control
                          type="text"
                          placeholder={`Option ${optIndex + 1}${optIndex > 1 ? " (optional)" : ""
                            }`}
                          value={opt}
                          onChange={(e) =>
                            handleOptionChange(index, optIndex, e.target.value)
                          }
                          className="form-control-custom"
                        />
                      </Form.Group>
                    ))}

                    {/* Right Answer Dropdown */}
                    <Form.Group>
                      <Form.Label className="form-label-custom">
                        Right Answer
                      </Form.Label>
                      <Form.Select
                        value={q.rightAnswer}
                        onChange={(e) =>
                          handleRightAnswerChange(index, e.target.value)
                        }
                        className="form-control-custom"
                      >
                        <option value="">Select correct answer</option>
                        {q.options
                          .filter((opt) => opt.trim() !== "")
                          .map((opt, i) => (
                            <option key={i} value={opt}>
                              Option {i + 1}: {opt}
                            </option>
                          ))}
                      </Form.Select>
                    </Form.Group>
                  </Card.Body>
                </Card>
              ))}

              {/* Add Question Button */}
              {questions.length < numQuestions && (
                <div className="text-center mb-4">
                  <Button
                    variant="success"
                    className="add-question-btn"
                    onClick={addQuestion}
                  >
                    Add Question
                  </Button>
                </div>
              )}
            </>
          )}
        </Container>
      </div>

      {/* Footer */}
      <footer className="footer-custom text-center py-3">
        Copyright &copy; QuizApp @2025
      </footer>
    </>
  );
};

export default CreateQuiz;
