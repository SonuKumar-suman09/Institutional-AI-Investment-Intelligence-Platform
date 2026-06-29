# InvestIQ - Development & Deployment Instructions

## Project Overview

InvestIQ is a professional multi-agent AI investment research platform built with Next.js, React, LangChain, and TypeScript. It provides institutional-grade investment analysis with comprehensive scoring and recommendations.

## Quick Start

### 1. Environment Setup
```bash
# Install dependencies
npm install

# Create environment configuration
cp .env.example .env.local

# Edit .env.local with your OpenAI API key
OPENAI_API_KEY=sk-your-key-here
```

### 2. Development
```bash
npm run dev
# Open http://localhost:3000
```

### 3. Build & Deploy
```bash
npm run build
npm start
```

## System Requirements

- **Node.js**: 18.0 or higher
- **npm**: 9.0 or higher
- **Memory**: 2GB minimum
- **Disk Space**: 500MB
- **Internet**: Required for LLM API calls

## Architecture

### Multi-Agent System
```
Input (Company Name)
    ↓
Investment Committee (Main Orchestrator)
    ├─→ Financial Analysis Agent
    ├─→ Competitive Research Agent
    ├─→ News & Trends Agent
    ├─→ Risk Assessment Agent
    └─→ Industry Outlook Agent
    ↓
Analysis Aggregation & Scoring
    ↓
Final Recommendation
    ↓
Output (JSON Report)
```

### Scoring Algorithm
1. Collect individual agent scores (0-100)
2. Apply weighted aggregation:
   - Financial Score (30%)
   - Industry Score (20%)
   - Risk Score (20%)
   - Bull Case (15%)
   - Bear Case (15%)
3. Calculate final investment score (0-100)
4. Generate recommendation based on score bands

## API Endpoints

### POST /api/analyze
Conduct comprehensive investment analysis

**Request:**
```json
{
  "companyName": "string",
  "industry": "string (optional)",
  "analysisDepth": "quick | standard | deep"
}
```

**Response:**
```json
{
  "company": "string",
  "investment_score": 0-100,
  "recommendation": "STRONG INVEST | INVEST | HOLD/WATCH | PASS",
  ...
}
```

## Key Components

### Frontend Components
- **Dashboard.tsx**: Main UI container
- **AnalysisForm.tsx**: Input form
- **ResultsDisplay.tsx**: Results container
- **ScoreCard.tsx**: Score visualization
- **SWOTAnalysis.tsx**: SWOT analysis display
- **CaseAnalysis.tsx**: Bull/Bear cases
- **MetricsTable.tsx**: Financial metrics

### Backend Modules
- **investment-committee.ts**: Multi-agent orchestrator
- **llm-setup.ts**: LLM initialization and tools
- **analysis.ts**: Utility functions
- **api/analyze/route.ts**: API endpoint

## Configuration Options

### LLM Models
```env
# OpenAI models
LLM_MODEL=gpt-4-turbo          # Recommended
LLM_MODEL=gpt-3.5-turbo        # Faster, cheaper
```

### Analysis Parameters
```env
RESEARCH_TIMEOUT_MS=30000      # 30 seconds
MAX_RESEARCH_DEPTH=3            # Number of lookup levels
LLM_TEMPERATURE=0.3             # 0 = deterministic, 1 = creative
```

## Deployment Options

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel Dashboard
# - OPENAI_API_KEY
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD ["npm", "start"]
```

### Traditional Server
```bash
npm run build
npm start
# Runs on port 3000
```

## Development Workflow

### Code Style
- Use TypeScript for type safety
- Follow ESLint rules
- Use functional components
- Implement error boundaries

### Adding New Features
1. Create component in `components/`
2. Add types to `types/index.ts`
3. Update API if needed
4. Test responsiveness
5. Update README if significant

### Debugging
```bash
# Enable debug logging
DEBUG=* npm run dev

# Check types
npm run type-check

# Lint code
npm run lint
```

## Testing the System

### Manual Testing
1. **Test Form Validation**
   - Enter empty company name
   - Enter special characters
   - Test character limit (100)

2. **Test Analysis**
   - Analyze well-known companies (Apple, Microsoft, Google)
   - Check if scores are reasonable (0-100)
   - Verify recommendation logic

3. **Test UI Responsiveness**
   - Test on mobile (use DevTools)
   - Test on tablet
   - Test on desktop
   - Verify all components display correctly

4. **Test Export**
   - Download JSON file
   - Verify JSON format
   - Check all fields are present

### API Testing
```bash
# Test POST endpoint
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"companyName":"Apple","industry":"Technology"}'

# Test GET endpoint
curl "http://localhost:3000/api/analyze?company=Apple&industry=Technology"
```

## Troubleshooting

### Issue: "OPENAI_API_KEY is not set"
**Solution**: Add `OPENAI_API_KEY` to `.env.local`

### Issue: Port 3000 already in use
**Solution**: 
```bash
npm run dev -- -p 3001
```

### Issue: LLM API calls timing out
**Solution**: Increase timeout in `.env.local`
```env
RESEARCH_TIMEOUT_MS=60000
```

### Issue: Build fails with TypeScript errors
**Solution**:
```bash
npm run type-check
# Review errors and fix
```

## Performance Optimization

- **Caching**: Enable in `.env.local` (`ENABLE_CACHE=true`)
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Use next/image for images
- **API Response**: Max 30 seconds per request
- **Database**: Consider adding for production

## Security Considerations

- ✅ Validate all inputs (company name validation)
- ✅ Sanitize LLM outputs
- ✅ Never expose API keys in client code
- ✅ Rate limit API calls in production
- ✅ Use HTTPS in production
- ✅ Implement authentication for production

## Production Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure `OPENAI_API_KEY` securely
- [ ] Set up proper error logging
- [ ] Enable caching
- [ ] Set up monitoring/alerts
- [ ] Configure CDN for assets
- [ ] Set up database backups
- [ ] Implement rate limiting
- [ ] Configure CORS properly
- [ ] Test all endpoints
- [ ] Verify responsive design
- [ ] Set up SSL/TLS certificates

## Monitoring & Analytics

### Key Metrics to Track
- API response times
- Error rates
- User engagement
- Analysis completion rates
- Popular companies analyzed

### Logging
```bash
# Check application logs
npm run dev 2>&1 | tee app.log
```

## Maintenance

### Regular Tasks
- Update dependencies monthly: `npm update`
- Review and rotate API keys
- Monitor API usage and costs
- Check for security vulnerabilities: `npm audit`
- Archive old analysis results

### Version Updates
```bash
# Check outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install package@latest
```

## Support & Escalation

1. **Build Issues**: Check `npm run type-check` output
2. **Runtime Issues**: Check browser console
3. **API Issues**: Verify `.env.local` settings
4. **Performance Issues**: Check API timeout settings
5. **LLM Issues**: Verify OpenAI API key and quota

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [LangChain Documentation](https://js.langchain.com/docs)
- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)

---

**Last Updated**: January 2024
**Version**: 1.0.0
**Status**: Production Ready
