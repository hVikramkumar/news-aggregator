# Contributing Guide

## 🤝 How to Contribute

Thank you for your interest in contributing to News Aggregator!

## 📋 Setup Development Environment

```bash
# Clone the repository
git clone https://github.com/yourusername/news-aggregator.git
cd news-aggregator

# Setup backend
cd server
npm install
cp .env.example .env
# Edit .env with your NewsAPI key

# Setup frontend (in another terminal)
cd client
npm install
```

## 🔧 Development Workflow

1. Create a new branch:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes
3. Test locally
4. Commit with meaningful messages:
```bash
git commit -m "feat: add dark mode support"
```

5. Push to your fork:
```bash
git push origin feature/your-feature-name
```

6. Open a Pull Request

## 📝 Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style (formatting, etc)
- `refactor` - Code refactoring
- `test` - Adding tests
- `chore` - Build, dependencies, etc

**Example:**
```
feat(filter): add advanced search with date range

- Add date picker component
- Implement date range filtering in backend
- Update API to support date parameters

Closes #123
```

## 🧪 Testing

### Backend Tests
```bash
cd server
npm test
```

### Frontend Tests
```bash
cd client
npm test
```

## 📚 Code Style

### Backend (JavaScript)
- Use ES6+ features
- Use async/await for asynchronous code
- Add error handling
- Write meaningful variable names

### Frontend (React)
- Use functional components with hooks
- Follow React best practices
- Add PropTypes or TypeScript
- Keep components small and focused

## 🐛 Bug Reports

Include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment info (OS, Node version, etc)

## 💡 Feature Requests

Include:
- Clear description of the feature
- Use case and motivation
- Possible implementation approach
- Any relevant mockups or examples

## ✅ Pull Request Checklist

- [ ] Code follows style guidelines
- [ ] Changes are well commented
- [ ] Documentation is updated
- [ ] Tests are added/updated
- [ ] No breaking changes
- [ ] Tested locally with different data

## 🚀 Areas for Contribution

- [ ] Add more news sources (RSS feeds, etc)
- [ ] Implement user accounts and saved articles
- [ ] Add dark mode
- [ ] Implement article summarization
- [ ] Add sentiment analysis
- [ ] Improve performance
- [ ] Add tests
- [ ] Improve documentation
- [ ] Fix reported issues

## 📞 Questions?

Feel free to open an issue or discussion for questions!

Thank you for contributing! 🙌
