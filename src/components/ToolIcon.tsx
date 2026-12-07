import {
  BarChart3,
  Bot,
  Box,
  Braces,
  BugPlay,
  Compass,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Network,
  Orbit,
  Radar,
  Search,
  Send,
  Server,
  Share2,
  Shield,
  Sparkles,
  Terminal,
  Waypoints,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react'

interface ToolIconProps {
  name: string
  className?: string
}

/**
 * Renders a crisp monochrome/accent vector glyph for every listed language,
 * framework, AI tool, database, and DevOps utility.
 */
export function ToolIcon({ name, className = 'h-3.5 w-3.5 shrink-0' }: ToolIconProps) {
  switch (name) {
    // Languages
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
          <path d="M12 3c-3.2 0-3 1.4-3 2.9V8h6v1H7.5C5.2 9 4 10.6 4 13s1.2 4 3.5 4H9v-2.2c0-1.6 1.3-2.8 3-2.8h4c1.4 0 2.5-1.1 2.5-2.5V5.9C18.5 4.2 17 3 12 3Z" />
          <path d="M12 21c3.2 0 3-1.4 3-2.9V16H9v-1h7.5c2.3 0 3.5-1.6 3.5-4s-1.2-4-3.5-4H15v2.2c0 1.6-1.3 2.8-3 2.8H8c-1.4 0-2.5 1.1-2.5 2.5v3.6C5.5 19.8 7 21 12 21Z" />
        </svg>
      )
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7.5 11.5h4.5M9.75 11.5v6.5M14.5 17.3c.6.5 1.4.7 2.2.7 1.1 0 1.8-.5 1.8-1.3 0-.8-.6-1.2-1.9-1.6-1.2-.4-1.8-.9-1.8-1.8 0-1 .9-1.7 2.1-1.7.8 0 1.4.2 1.9.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10.5 11v4.7c0 1.3-.7 2-1.8 2-.7 0-1.2-.3-1.5-.7M14 17.2c.5.5 1.3.7 2.1.7 1.1 0 1.9-.5 1.9-1.4 0-.8-.5-1.2-1.8-1.6-1.1-.4-1.7-.8-1.7-1.7 0-1 .8-1.6 2-1.6.7 0 1.3.2 1.7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    case 'Java':
      return <Flame className={className} />
    case 'SQL':
      return <Database className={className} />
    case 'Cypher':
      return <Share2 className={className} />
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M10.8 9.6a3 3 0 1 0 0 4.8M13.5 12h2.6M14.8 10.7v2.6M16.9 12h2.2M18 10.9v2.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'C':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M14.6 9.3a3.6 3.6 0 1 0 0 5.4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'Bash':
      return <Terminal className={className} />

    // Frameworks & UI
    case 'FastAPI':
      return <Zap className={className} />
    case 'Next.js 16':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
          <circle cx="12" cy="12" r="9.2" />
          <path d="M8.5 16V8.5l7.8 9.6M15.5 8.5v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'React 19':
    case 'React Native':
      return <Orbit className={className} />
    case 'Node.js':
      return <Server className={className} />
    case 'Express.js':
      return <Waypoints className={className} />
    case 'Tailwind CSS v4':
      return <Wind className={className} />
    case 'Zustand':
      return <Layers className={className} />
    case 'ReactFlow':
      return <Workflow className={className} />
    case 'React Query':
      return <Zap className={className} />
    case 'D3.js':
      return <BarChart3 className={className} />

    // AI, Agents & Search
    case 'PyTorch':
      return <Flame className={className} />
    case 'ONNX Runtime (INT8)':
      return <Cpu className={className} />
    case 'NLP':
    case 'OCR':
      return <Sparkles className={className} />
    case 'LangChain':
    case 'LangGraph':
      return <Workflow className={className} />
    case 'FAISS':
      return <Radar className={className} />
    case 'GLiNER':
      return <Sparkles className={className} />
    case 'BAAI/bge-m3':
      return <Network className={className} />
    case 'MCP':
      return <GitBranch className={className} />
    case 'OpenAI / DeepSeek / Gemini':
      return <Bot className={className} />

    // Data, Auth & DevOps
    case 'PostgreSQL':
    case 'Redis':
      return <Database className={className} />
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className}>
          <path d="M12 3c2.8 3.1 4.8 6.4 4.8 10 0 3.2-2.1 5.6-4.8 7-2.7-1.4-4.8-3.8-4.8-7 0-3.6 2-6.9 4.8-10Z" strokeLinejoin="round" />
          <path d="M12 10v11" strokeLinecap="round" />
        </svg>
      )
    case 'Neo4j':
      return <Share2 className={className} />
    case 'OpenSearch':
      return <Search className={className} />
    case 'Keycloak':
      return <KeyRound className={className} />
    case 'Docker':
      return <Box className={className} />
    case 'Kubernetes':
      return <Compass className={className} />
    case 'NGINX':
      return <Shield className={className} />
    case 'Playwright':
      return <BugPlay className={className} />
    case 'Crawlee':
      return <Globe className={className} />
    case 'Cheerio':
      return <Braces className={className} />
    case 'Postman':
      return <Send className={className} />
    case 'Antigravity':
    case 'Claude Code':
      return <Bot className={className} />

    default:
      return <Cpu className={className} />
  }
}
