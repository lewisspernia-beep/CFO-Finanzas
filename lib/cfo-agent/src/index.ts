import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

/**
 * CFO Agent: Agente autónomo generativo para análisis financiero familiar
 * Utiliza Google Gemini Pro para decisiones autónomas
 */

// Schema para análisis financiero
const FinancialAnalysisSchema = z.object({
  summary: z.string().describe('Resumen ejecutivo del estado financiero'),
  
  metrics: z.object({
    totalIncome: z.number().describe('Ingresos totales'),
    totalExpenses: z.number().describe('Gastos totales'),
    savingsRate: z.number().describe('Tasa de ahorro (%)'),
    healthScore: z.number().describe('Score de salud financiera 0-100'),
    riskLevel: z.enum(['bajo', 'medio', 'alto']).describe('Nivel de riesgo'),
  }),

  insights: z.array(
    z.object({
      title: z.string().describe('Título del insight'),
      description: z.string().describe('Descripción detallada'),
      severity: z.enum(['info', 'warning', 'alert']),
      action: z.string().optional().describe('Acción recomendada'),
    })
  ).describe('Insights generados por IA'),

  recommendations: z.array(
    z.object({
      category: z.string().describe('Categoría (ahorro, inversión, gasto, etc)'),
      recommendation: z.string().describe('Recomendación específica'),
      priority: z.enum(['baja', 'media', 'alta']),
      estimatedImpact: z.string().describe('Impacto estimado'),
    })
  ).describe('Recomendaciones autónomas del CFO'),

  predictions: z.object({
    cashflowNext30Days: z.number().describe('Flujo de caja proyectado 30 días'),
    savingsProjection: z.number().describe('Proyección de ahorros en 12 meses'),
    riskFactors: z.array(z.string()).describe('Factores de riesgo identificados'),
  }).describe('Predicciones basadas en patrones históricos'),

  autonomousDecisions: z.object({
    shouldIncreaseSavings: z.boolean().describe('¿Aumentar monto de ahorro?'),
    suggestedBudgetAllocation: z.record(z.number()).describe('Asignación sugerida por categoría'),
    investmentOpportunities: z.array(z.string()).describe('Oportunidades de inversión identificadas'),
  }).describe('Decisiones autónomas que el CFO puede tomar'),
});

interface TransactionData {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
}

interface CFOAnalysisInput {
  transactions: TransactionData[];
  goals?: {
    monthlyTarget: number;
    yearlyTarget: number;
  };
  riskTolerance?: 'conservador' | 'moderado' | 'agresivo';
}

/**
 * Ejecuta análisis financiero autónomo
 */
export async function analyzFinances(input: CFOAnalysisInput) {
  const { transactions, goals, riskTolerance = 'moderado' } = input;

  // Preparar contexto para la IA
  const transactionSummary = prepareTransactionSummary(transactions);
  
  const prompt = `
Eres un CFO experto en finanzas familiares. Analiza los siguientes datos financieros y proporciona:

DATOS FINANCIEROS:
${JSON.stringify(transactionSummary, null, 2)}

OBJETIVOS:
${goals ? JSON.stringify(goals, null, 2) : 'No definidos'}

TOLERANCIA AL RIESGO: ${riskTolerance}

Realiza un análisis profundo que incluya:
1. Métricas financieras clave
2. Insights basados en patrones detectados
3. Recomendaciones específicas y accionables
4. Predicciones de flujo de caja y ahorros
5. Decisiones autónomas que el CFO puede tomar

Sé específico, usa números reales y proporciona justificación para cada recomendación.
  `;

  try {
    const result = await generateObject({
      model: google('gemini-1.5-pro'),
      schema: FinancialAnalysisSchema,
      prompt,
      temperature: 0.7,
      maxTokens: 2000,
    });

    return {
      success: true,
      analysis: result.object,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('CFO Analysis Error:', error);
    throw new Error(`CFO analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Genera reporte ejecutivo mensual
 */
export async function generateMonthlyReport(input: CFOAnalysisInput) {
  const analysis = await analyzFinances(input);
  
  return {
    ...analysis,
    reportType: 'monthly',
    generatedAt: new Date(),
    sections: {
      executive_summary: analysis.analysis.summary,
      key_metrics: analysis.analysis.metrics,
      top_insights: analysis.analysis.insights.slice(0, 5),
      priority_actions: analysis.analysis.recommendations.filter(r => r.priority === 'alta'),
      cash_flow_forecast: analysis.analysis.predictions,
    },
  };
}

/**
 * Prepara resumen de transacciones para análisis
 */
function prepareTransactionSummary(transactions: TransactionData[]) {
  const income = transactions.filter(t => t.type === 'income');
  const expenses = transactions.filter(t => t.type === 'expense');

  const categoryBreakdown = expenses.reduce(
    (acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    },
    {} as Record<string, number>
  );

  return {
    period: getPeriodFromTransactions(transactions),
    totalIncome: income.reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: expenses.reduce((sum, t) => sum + t.amount, 0),
    net: income.reduce((sum, t) => sum + t.amount, 0) - expenses.reduce((sum, t) => sum + t.amount, 0),
    transactionCount: transactions.length,
    categoryBreakdown,
    topCategories: Object.entries(categoryBreakdown)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([name, amount]) => ({ name, amount })),
    lastTransaction: transactions[transactions.length - 1]?.date,
  };
}

/**
 * Detecta período de transacciones
 */
function getPeriodFromTransactions(transactions: TransactionData[]) {
  if (transactions.length === 0) return null;

  const dates = transactions.map(t => new Date(t.date));
  const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
  const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));

  return {
    start: minDate.toISOString().split('T')[0],
    end: maxDate.toISOString().split('T')[0],
  };
}

/**
 * Ejecuta decisiones autónomas del CFO
 */
export async function executeAutonomousDecisions(
  analysis: Awaited<ReturnType<typeof analyzFinances>>,
  callback?: (decision: string, result: any) => Promise<void>
) {
  const decisions = analysis.analysis.autonomousDecisions;
  const results = [];

  try {
    // Aumentar ahorro si es recomendado
    if (decisions.shouldIncreaseSavings && callback) {
      await callback('increase_savings', {
        amount: 'Auto-calculated based on surplus',
        effective: new Date(),
      });
      results.push('✅ Aumento de ahorro configurado');
    }

    // Aplicar asignación de presupuesto sugerida
    if (Object.keys(decisions.suggestedBudgetAllocation).length > 0 && callback) {
      await callback('apply_budget', decisions.suggestedBudgetAllocation);
      results.push('✅ Presupuesto optimizado');
    }

    // Log de oportunidades de inversión
    if (decisions.investmentOpportunities.length > 0) {
      results.push(`✅ ${decisions.investmentOpportunities.length} oportunidades de inversión identificadas`);
    }

    return { success: true, actions: results };
  } catch (error) {
    console.error('Autonomous decisions execution failed:', error);
    return { success: false, error: String(error) };
  }
}
