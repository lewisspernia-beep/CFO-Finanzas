# Clarity CFO Brain - Agente Autónomo Generativo para Finanzas Familiares

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-active-brightgreen.svg)
![Version](https://img.shields.io/badge/version-0.0.1-blue.svg)

## 🎯 Overview

**Clarity CFO Brain** es un **agente autónomo generativo** que actúa como un CFO personal para gestionar finanzas familiares. Utiliza IA (Google Gemini Pro) para:

- 📊 **Análisis financiero profundo** en tiempo real
- 🤖 **Decisiones autónomas** basadas en patrones
- 💡 **Insights generados** por IA
- 📈 **Predicciones** de cashflow y ahorros
- 🎯 **Recomendaciones** personalizadas
- ☁️ **100% en la nube** (sin instalación en PC)
- 💰 **Totalmente gratis** con créditos de Google Gemini

## 🚀 Quick Start

### Prerequisites
- Node.js 24+
- pnpm 9+
- Una cuenta de [Supabase](https://supabase.com) (PostgreSQL gratis)
- Una API key de [Google Gemini Pro](https://ai.google.dev) (créditos gratis)

### Clone & Setup

```bash
# Clonar repositorio
git clone https://github.com/lewisspernia-beep/CFO-Finanzas.git
cd CFO-Finanzas

# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env.local

# Llenar tus valores:
# DATABASE_URL=postgresql://...
# OPENAI_API_KEY=sk-...
# GOOGLE_GENERATIVE_AI_API_KEY=AIza...
```

### Development

```bash
# Ejecutar API + Dashboard
pnpm dev

# Typecheck
pnpm run typecheck

# Build
pnpm run build
```

## 🏗️ Estructura del Proyecto

```
CFO-Finanzas/
├── lib/
│   ├── db/                          # Drizzle ORM + Esquema
│   ├── api-client-react/            # Hooks reutilizables
│   ├── api-zod/                     # Schemas compartidos
│   └── cfo-agent/ ⭐ NUEVO           # Agente autónomo IA
│
├── artifacts/
│   ├── api-server/                  # Express API
│   ├── dashboard/                   # React Vite
│   └── mockup-sandbox/              # Pruebas UI
│
├── scripts/
│   ├── seed-db.ts
│   └── migrate.ts
│
├── .github/workflows/
│   └── deploy.yml                   # CI/CD automático
│
├── vercel.json                      # ⭐ Config Vercel
└── pnpm-workspace.yaml              # ⭐ Best practices 2026
```

## 🤖 CFO Agent - Características Principales

### 1. Análisis Automático
```bash
POST /api/cfo/analyze
Content-Type: application/json

{
  "transactions": [
    { "id": "1", "date": "2024-01-15", "amount": 5000, "category": "salary", "type": "income" },
    { "id": "2", "date": "2024-01-16", "amount": 1200, "category": "rent", "type": "expense" }
  ],
  "goals": { "monthlyTarget": 1000, "yearlyTarget": 12000 },
  "riskTolerance": "moderado"
}

Response:
{
  "analysis": {
    "summary": "Excelente salud financiera...",
    "metrics": { "savingsRate": 42.5, "healthScore": 87 },
    "insights": [...],
    "recommendations": [...],
    "autonomousDecisions": {...}
  }
}
```

### 2. Reportes Mensuales
```bash
GET /api/cfo/monthly-report
```

### 3. Ejecución Autónoma
```bash
POST /api/cfo/execute-decisions
```

## 📊 Stack Tecnológico

| Layer | Tecnología |
|-------|-----------|
| **Frontend** | React 19, Vite, TailwindCSS, Radix UI |
| **Backend** | Express.js, Drizzle ORM |
| **Database** | PostgreSQL (Supabase) |
| **IA/ML** | Google Gemini Pro, OpenAI (opcional) |
| **Deployment** | Vercel (Frontend) + Railway/Render (Backend) |
| **Monorepo** | pnpm workspaces |
| **Type Safety** | TypeScript, Zod |

## ☁️ Deploy Vercel (Gratis)

### 1. Dashboard (Interfaz web)
```bash
# Vercel Auto Deploy desde GitHub
https://cfo-dashboard.vercel.app
```

### 2. Backend API
```bash
# Railway o Render (gratis con límites)
https://cfo-api-prod.up.railway.app
```

### 3. Base de Datos
```bash
# Supabase PostgreSQL (500MB gratis)
```

### 4. IA Generativa
```bash
# Google Gemini Pro (créditos gratis)
```

### Pasos para Deploy:

1. **Fork** este repositorio a tu GitHub
2. **Conectar Vercel** a tu repositorio
3. **Agregar variables de entorno** en Vercel
4. **Deploy automático** en cada push a `main`

```bash
# Secretos necesarios en Vercel:
VITE_API_URL=https://tu-api.railway.app
DATABASE_URL=postgresql://...
GOOGLE_GENERATIVE_AI_API_KEY=AIza...
```

## 🔐 Características de Seguridad

- ✅ Environment variables encriptadas
- ✅ CORS configurado
- ✅ Rate limiting en API
- ✅ Validación Zod en todos los endpoints
- ✅ Logs centralizados con Pino
- ✅ Backups automáticos en PostgreSQL

## 📈 Capacidades del CFO Agent

### Análisis Financiero
- Ingresos vs Gastos
- Tasa de ahorro
- Score de salud (0-100)
- Nivel de riesgo (bajo/medio/alto)

### Insights Inteligentes
- Detección de anomalías (z-score)
- Patrones de gasto
- Oportunidades de ahorro
- Alertas automáticas

### Recomendaciones
- Presupuestos optimizados
- Metas de ahorro
- Estrategias de inversión
- Análisis de riesgo

### Predicciones
- Cashflow 30 días
- Proyección de ahorros (12 meses)
- Factores de riesgo
- Oportunidades de inversión

### Decisiones Autónomas
- Aumentar/reducir ahorro
- Rebalancear presupuesto
- Alertas de emergencia
- Sugerencias de inversión

## 📱 Acceso Multi-Dispositivo

- 💻 Web: `cfo-dashboard.vercel.app`
- 📱 Mobile-responsive
- ⚡ Progressive Web App (PWA)
- 🔄 Sincronización en tiempo real

## 🎓 Documentación

- [API Docs](./docs/API.md)
- [Database Schema](./docs/SCHEMA.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [Architecture Decision Records](./docs/ADR.md)

## 📞 Soporte

- 📧 Email: support@claritycfo.com
- 🐛 Issues: [GitHub Issues](https://github.com/lewisspernia-beep/CFO-Finanzas/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/lewisspernia-beep/CFO-Finanzas/discussions)

## 📄 Licencia

MIT License - ver [LICENSE](./LICENSE)

## 🙏 Agradecimientos

Construido con ❤️ usando:
- [Google Gemini Pro](https://ai.google.dev)
- [OpenAI API](https://openai.com)
- [Drizzle ORM](https://orm.drizzle.team)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)

---

**¿Preguntas?** Abre un issue o contacta al equipo. ¡Estamos aquí para ayudarte! 🚀
