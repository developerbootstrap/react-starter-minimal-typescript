# Contributing to React Minimal TypeScript Starter

We love your input! We want to make contributing to this React starter template as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, to track issues and feature requests, as well as accept pull requests.

## Quick Setup for Contributors

1. **Fork the Repository**

   ```bash
   # Fork via GitHub UI, then:
   git clone https://github.com/YOUR_USERNAME/react-starter-minimal-typescript.git
   cd react-starter-minimal-typescript
   ```

2. **Install Dependencies**

   ```bash
   npm install
   npm run e2e:install   # Chromium for the browser tests, needed by npm run check
   ```

3. **Start Development**

   ```bash
   npm run dev
   ```

4. **Run Tests**

   ```bash
   npm test
   npm run test:coverage
   npm run e2e
   ```

5. **Code Quality Checks**
   ```bash
   npm run check   # type-check, lint, format check, test, build and e2e
   ```

## Pull Request Process

1. **Create a Feature Branch**

   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make Your Changes**
   - Follow existing code patterns and conventions
   - Add tests for new functionality
   - Update documentation as needed
   - Ensure TypeScript types are properly defined

3. **Quality Assurance**

   ```bash
   # Must pass before you open a pull request:
   npm run check
   ```

4. **Commit Your Changes**

   ```bash
   git add .
   git commit -m 'feat: add amazing feature'
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/amazing-feature
   # Create pull request via GitHub UI
   ```

## Code Style Guidelines

### TypeScript

- Use strict TypeScript configuration
- Define proper interfaces and types
- Avoid `any` types
- Use meaningful variable and function names
- Prefer `const` over `let` where possible

### React

- Use functional components with hooks
- Follow React best practices
- Implement proper error boundaries where needed
- Use semantic HTML elements
- Ensure accessibility compliance

### CSS

- Use CSS custom properties for theming
- Follow BEM methodology for class naming
- Ensure responsive design
- Support dark/light themes
- Maintain consistency with existing styles

### Testing

- Write tests for new features
- Maintain or improve test coverage
- Use React Testing Library best practices
- Test user interactions, not implementation details

## Reporting Bugs

We use GitHub issues to track public bugs. Report a bug by [opening a new issue](https://github.com/developerbootstrap/react-starter-minimal-typescript/issues).

**Great Bug Reports** include:

- A quick summary and/or background
- Steps to reproduce
  - Be specific!
  - Give sample code if you can
- What you expected would happen
- What actually happens
- Notes (possibly including why you think this might be happening, or stuff you tried that didn't work)

## Feature Requests

We welcome feature requests! Please note:

1. **Check existing issues** first to avoid duplicates
2. **Explain the use case** - why would this feature be valuable?
3. **Keep scope minimal** - this is a minimal starter template
4. **Consider alternatives** - would this be better as documentation or a separate package?

## Project Structure

When contributing, please maintain the established project structure:

```
src/
├── components/          # Reusable UI components
│   ├── icons/          # Icon components
│   ├── *.tsx           # Component files
├── stores/             # Zustand state management
├── views/              # Page components
├── router/             # React Router setup
├── test/               # Testing utilities
├── App.tsx             # Root component
└── main.tsx           # Entry point
```

## Dependencies

### Adding New Dependencies

Before adding new dependencies:

1. **Check if really needed** - Can this be implemented with existing dependencies?
2. **Evaluate bundle size** - Compare the `npm run build` output before and after
3. **Check license compatibility** - Must be MIT, Apache 2.0, or BSD
4. **Verify maintenance** - Active maintenance and good security record
5. **Consider alternatives** - Choose the most lightweight option

### Updating Dependencies

- Dependencies should be kept up to date
- Test thoroughly after updates
- Update documentation if APIs change
- Consider breaking changes and migration paths

## Security

### Reporting Security Vulnerabilities

Please do not report security vulnerabilities through public GitHub issues.

Instead, email us at: `security@developerbootstrap.com`

### Security Best Practices

- Never commit API keys, secrets, or sensitive data
- Use `npm audit` to check for vulnerabilities
- Keep dependencies updated
- Follow secure coding practices
- Validate user inputs

## Documentation

### Documentation Standards

- Keep README.md accurate and up to date
- Include clear examples and code snippets
- Document breaking changes
- Update version badges when dependencies change
- Ensure all links work correctly

### Writing Style

- Use clear, concise language
- Include code examples where helpful
- Structure content logically
- Use proper markdown formatting
- Test all documented procedures

## Community

### Getting Help

- **Documentation**: [Website](https://developerbootstrap.com)
- **Issues**: [GitHub Issues](https://github.com/developerbootstrap/react-starter-minimal-typescript/issues)
- **Support**: [developerbootstrap.com/support](https://developerbootstrap.com/support)

## License

By contributing, you agree that your contributions will be licensed under the MIT License that covers the project. Feel free to contact the maintainers if that's a concern.

## Questions?

Don't hesitate to reach out if you have questions about contributing. We're here to help make your contribution experience smooth and enjoyable!

---

Thank you for contributing to making this starter template better for everyone! 🚀
