# Contributing to Amit Wolf Real Estate

Thank you for your interest in contributing to this project! 🏠

## 🚀 Getting Started

1. **Fork the repository**
2. **Clone your fork**: `git clone https://github.com/your-username/amit-wolf-realestate.git`
3. **Install dependencies**: Follow the setup instructions in README.md
4. **Create a branch**: `git checkout -b feature/your-feature-name`

## 🔧 Development Setup

### Using Docker (Recommended)
```bash
./start-docker.sh dev
```

### Manual Setup
```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --port 8001

# Frontend
cd frontend
yarn install
yarn start
```

## 📝 Contribution Guidelines

### Code Style
- **Frontend**: Follow React best practices, use TypeScript where possible
- **Backend**: Follow PEP 8 Python style guide
- **Formatting**: Use Prettier for frontend, Black for backend
- **Linting**: ESLint for frontend, Flake8 for backend

### Commit Messages
Use conventional commit format:
```
feat: add property search functionality
fix: resolve mobile responsiveness issue
docs: update API documentation
test: add unit tests for property service
```

### Pull Request Process
1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update the README.md with details of changes
5. Request review from maintainers

## 🧪 Testing

```bash
# Run all tests
npm run test:all

# Backend tests
cd backend && pytest

# Frontend tests  
cd frontend && yarn test

# E2E tests
yarn test:e2e
```

## 🐛 Bug Reports

When filing a bug report, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (OS, browser, etc.)

## 💡 Feature Requests

For new features:
- Check existing issues first
- Provide clear use case
- Include mockups/wireframes if UI-related
- Consider implementation complexity

## 📱 Mobile Testing

Please test on:
- iOS Safari
- Android Chrome
- Various screen sizes (320px to 1920px)

## 🌍 Internationalization

- Hebrew (he) is the primary language
- English (en) support is welcome
- RTL layout considerations required

## 📞 Questions?

Feel free to reach out:
- Create an issue for bugs/features
- Email: amit@wolf-realestate.com
- Discussion forum (coming soon)

Thank you for contributing! 🙏