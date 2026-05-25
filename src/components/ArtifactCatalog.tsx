import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { RESEARCH_FRAMEWORK } from '../data/researchFramework';
import { 
  Search, BookOpen, Layers, FileText, Wrench, 
  Sparkles, CheckCircle2, Filter, Info, ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface CatalogItem {
  id: string;
  name: string;
  description: string;
  type: 'method' | 'deliverable';
  stage: 'Descubrir' | 'Comprender' | 'Validar' | 'Transversal';
  typicalTime: string;
  bestPractice: string;
}

const CATALOG_ITEMS: CatalogItem[] = [
  // --- MÉTODOS UXR ---
  {
    id: 'benchmark',
    name: 'Benchmark',
    description: 'Comparar productos, flujos y soluciones de la competencia y referentes para detectar brechas y oportunidades de diseño.',
    type: 'method',
    stage: 'Descubrir',
    typicalTime: '2-4 días',
    bestPractice: 'No mires solo a tus competidores directos; analiza industrias diferentes con desafíos de usabilidad similares.'
  },
  {
    id: 'desk-research',
    name: 'Desk Research',
    description: 'Recolección de información preexistente (estudios previos, analítica web, feedback de servicio al cliente) para contextualizar, acotar el problema y generar hipótesis iniciales.',
    type: 'method',
    stage: 'Descubrir',
    typicalTime: '1-3 días',
    bestPractice: 'Centraliza los hallazgos en un muro colaborativo clasificado por certeza y relevancia antes de planificar trabajo cualitativo.'
  },
  {
    id: 'entrevistas-cualitativas',
    name: 'Entrevistas Cualitativas',
    description: 'Pláticas estructuradas o semi-estructuradas enfocadas en comprender de fondo las motivaciones, modelos mentales, dolores y barreras de los usuarios.',
    type: 'method',
    stage: 'Comprender',
    typicalTime: '3-8 días',
    bestPractice: 'Evita preguntas capciosas o que predispongan la respuesta. Enfócate siempre en experiencias reales del pasado reciente.'
  },
  {
    id: 'encuestas',
    name: 'Encuestas',
    description: 'Instrumento cuantitativo estructurado para validar percepción, satisfacción, hábitos o caracterización del usuario a escala representativa.',
    type: 'method',
    stage: 'Transversal',
    typicalTime: '5-10 días',
    bestPractice: 'Mantén la encuesta breve (menos de 10 preguntas) e incluye incentivos claros para maximizar el ratio de respuesta.'
  },
  {
    id: 'evaluacion-heuristica',
    name: 'Evaluación Heurística',
    description: 'Inspección de usabilidad experta de la interfaz basada en principios de diseño de experiencia establecidos para diagnosticar problemas críticos de interacción.',
    type: 'method',
    stage: 'Validar',
    typicalTime: '2-5 días',
    bestPractice: 'Acompaña la heurística con captura de pantallas del flujo marcando el problema y asignando severidad (baja, media, alta).'
  },
  {
    id: 'field-studies',
    name: 'Field Studies',
    description: 'Investigación de campo directa donde se observa directamente a los usuarios en sus entornos de trabajo o vida cotidianos para entender contextos reales de interacción.',
    type: 'method',
    stage: 'Comprender',
    typicalTime: '5-12 días',
    bestPractice: 'Utiliza el método del observador silencioso para minimizar el efecto Hawthorne (los usuarios actúan diferente si se sienten observados).'
  },
  {
    id: 'focus-groups',
    name: 'Focus Groups',
    description: 'Conversación grupal guiada con un grupo de usuarios seleccionados bajo un perfil específico para explorar discursos, deseos colectivos y percepciones de marca.',
    type: 'method',
    stage: 'Descubrir',
    typicalTime: '4-7 días',
    bestPractice: 'Es una gran herramienta para co-creación y generación de narrativas, pero nunca lo uses para validar usabilidad individual.'
  },
  {
    id: 'workshops-participativos',
    name: 'Workshops Participativos',
    description: 'Sesiones colaborativas estructuradas para co-crear soluciones, mapear necesidades o alinear visiones de diseño junto a usuarios, desarrolladores y stakeholders del negocio.',
    type: 'method',
    stage: 'Descubrir',
    typicalTime: '2-4 días',
    bestPractice: 'Define roles de facilitador, apuntador de ideas y cronometrador para asegurar el foco y el cumplimiento de la agenda.'
  },
  {
    id: 'shadowing',
    name: 'Shadowing',
    description: 'Técnica de observación contextual minuciosa de las tareas de un usuario paso a paso sin intervenir activamente en su ejecución real.',
    type: 'method',
    stage: 'Comprender',
    typicalTime: '3-7 días',
    bestPractice: 'Toma notas visuales e identifica las herramientas y bifurcaciones informales que los usuarios crean para solucionar dolores del sistema.'
  },
  {
    id: 'tree-testing',
    name: 'Tree Testing',
    description: 'Prueba de usabilidad basada en texto para validar la arquitectura y el árbol de navegación de un sitio o app, asegurando que los usuarios encuentren la información con facilidad.',
    type: 'method',
    stage: 'Validar',
    typicalTime: '3-6 días',
    bestPractice: 'Mantén la jerarquía y niveles del árbol realistas al menú final para medir con precisión la facilidad de localización.'
  },
  {
    id: 'usability-testing-moderado',
    name: 'Usability Testing Moderado',
    description: 'Prueba de usabilidad interactiva uno a uno donde el facilitador guía al participante a través de tareas específicas para evaluar la comprensión y operabilidad.',
    type: 'method',
    stage: 'Validar',
    typicalTime: '4-8 días',
    bestPractice: 'Pide al usuario que "piense en voz alta" durante toda la prueba de manera que captures el modelo mental de fondo.'
  },
  {
    id: 'usability-testing-no-moderado',
    name: 'Usability Testing No Moderado',
    description: 'Prueba alojada en línea en plataformas automatizadas que permite a los usuarios ejecutar tareas propuestas en interfaces o prototipos sin un guía en vivo.',
    type: 'method',
    stage: 'Validar',
    typicalTime: '3-6 días',
    bestPractice: 'Asegura que los enunciados sean sumamente inequívocos, ya que no habrá ningún moderador conectado capaz de destrabar al usuario.'
  },
  {
    id: 'guerrilla-testing',
    name: 'Guerrilla Testing',
    description: 'Pruebas de usabilidad rápidas e informales en campo o entornos transcurridos con prototipos de baja fidelidad para recolectar feedback temprano a bajísimo costo.',
    type: 'method',
    stage: 'Validar',
    typicalTime: '1-2 días',
    bestPractice: 'Define un incentivo de recompensa simple y rápido (ej. un café o un snack) y no pases de 3 preguntas o tareas por persona.'
  },
  {
    id: 'modelos-mentales',
    name: 'Modelos Mentales',
    description: 'Mapeo conceptual que estructura cómo el usuario comprende, asocia y procesa un dominio de información o proceso particular fuera del espectro técnico.',
    type: 'method',
    stage: 'Comprender',
    typicalTime: '5-10 días',
    bestPractice: 'Usa esta metodología para alinear las arquitecturas lógicas del backend con el lenguaje natural y flujo mental del consumidor.'
  },
  {
    id: 'card-sorting',
    name: 'Card Sorting',
    description: 'Método colaborativo donde los participantes agrupan categorías, flujos e ítems de información según su criterio intuitivo de similitud y jerarquías.',
    type: 'method',
    stage: 'Descubrir',
    typicalTime: '2-5 días',
    bestPractice: 'Combina Card Sorting Abierto (para descubrir nombres de categorías) con Card Sorting Cerrado (para validar categorías ya predefinidas).'
  },

  // --- ENTREGABLES / OUTPUTS ---
  {
    id: 'research-plans',
    name: 'Research Plans',
    description: 'Plan metodológico estructurado que define problemas, preguntas de negocio, perfiles de reclutamiento, cronograma de actividades e hipótesis rectoras.',
    type: 'deliverable',
    stage: 'Descubrir',
    typicalTime: '1-2 días',
    bestPractice: 'Involucra al Product Owner y Diseñador desde el borrador inicial para asegurar que las preguntas respondan a hitos urgentes.'
  },
  {
    id: 'insight-statements',
    name: 'Insight Statements',
    description: 'Declaraciones de verdad reveladoras sobre fricciones y necesidades no evidentes descubiertas directamente durante el análisis de hallazgos.',
    type: 'deliverable',
    stage: 'Comprender',
    typicalTime: '1-3 días',
    bestPractice: 'Un buen insight debe ser accionable, describir el dolor latente e ir respaldado por evidencia (verbatim de audio o video).'
  },
  {
    id: 'journey-maps',
    name: 'Journey Maps',
    description: 'Flujograma visual que traza el recorrido emocional y funcional del cliente cruzando etapas del servicio, puntos de contacto, dolores, tareas y oportunidades.',
    type: 'deliverable',
    stage: 'Comprender',
    typicalTime: '2-4 días',
    bestPractice: 'Distingue claramente un mapa con datos reales (basado en research cualitativo) de un mapa hipotético o supuesto (As-Is preliminar).'
  },
  {
    id: 'problem-statements',
    name: 'Problem Statements',
    description: 'Enunciación sintética, clara y sin sesgos de solución del problema de diseño que acota los esfuerzos creativos del escuadrón técnico y de UX.',
    type: 'deliverable',
    stage: 'Descubrir',
    typicalTime: '1 día',
    bestPractice: 'Usa la estructura: "[Usuario] necesita [necesidad] porque [revelación/dolor detectado]".'
  },
  {
    id: 'backlog-research',
    name: 'Backlog de Research',
    description: 'Listado priorizado de preguntas críticas, hipótesis dudosas de diseño o dudas estratégicas del negocio que deben investigarse en sprints sucesivos.',
    type: 'deliverable',
    stage: 'Transversal',
    typicalTime: 'Continuo',
    bestPractice: 'Ordena el backlog cruzando la criticidad para la UX (dolor severo) con la falta de certidumbre actual del equipo.'
  },
  {
    id: 'matrices-validacion',
    name: 'Matrices de Validación',
    description: 'Matriz visual que permite colocar hipótesis y suposiciones del estudio en un mapa mapeado por criticidad UX y esfuerzo técnico estimado de resolución.',
    type: 'deliverable',
    stage: 'Validar',
    typicalTime: '1-2 días',
    bestPractice: 'Completa esta matriz en sesiones tripartitas compuestas por UX Research, Product Management y Tech Lead.'
  },
  {
    id: 'research-reports',
    name: 'Research Reports',
    description: 'Reporte estratégico enfocado en hallazgos, videos ilustrativos, gráficos cuantitativos y recomendaciones accionables priorizadas para el chapter.',
    type: 'deliverable',
    stage: 'Transversal',
    typicalTime: '2-4 días',
    bestPractice: 'Minimiza el texto descriptivo. Prefiere capturas funcionales de los flujos, citas literales memorables y síntesis ejecutivas tipo semáforo.'
  },
  {
    id: 'learning-cards',
    name: 'Learning Cards',
    description: 'Formato visual sintético y autoconclusivo para reportar aprendizajes de estudios rápidos de forma altamente visual para stakeholders.',
    type: 'deliverable',
    stage: 'Validar',
    typicalTime: '1 día',
    bestPractice: 'Crea una plantilla estándar reusable de manera que cualquier persona del equipo lea las tarjetas de aprendizaje en menos de 2 minutos.'
  },
  {
    id: 'dashboards',
    name: 'Dashboards',
    description: 'Tableros interactivos con KPIs funcionales y métricas de desempeño asociadas a usabilidad, ratios de éxito en tareas de usuario y NPS.',
    type: 'deliverable',
    stage: 'Transversal',
    typicalTime: '3-6 días',
    bestPractice: 'Establece tableros continuos que los tomadores de decisión o POs puedan consultar periódicamente de manera autónoma.'
  },
  {
    id: 'mapas-as-is',
    name: 'Mapas As-Is',
    description: 'Diseño esquemático del viaje del cliente de la experiencia actual detallando las fricciones latentes, dolores operativos y quiebres de servicio.',
    type: 'deliverable',
    stage: 'Comprender',
    typicalTime: '2-3 días',
    bestPractice: 'Úsalo como plano diagnóstico inicial para acordar con toda la mesa técnica sobre qué secciones del flujo atacar primero.'
  },
  {
    id: 'scorecards-ux',
    name: 'Scorecards UX',
    description: 'Evaluación de usabilidad mediante métricas de desempeño estandarizadas (SUS, UMUX, tiempos de tarea) expresado de manera agregada.',
    type: 'deliverable',
    stage: 'Validar',
    typicalTime: '2-4 días',
    bestPractice: 'Utilízalos como línea base antes del rediseño para poder cuantificar detalladamente el retorno de inversión (ROI) de la UI mejorada.'
  },
  {
    id: 'hallazgos-priorizados',
    name: 'Hallazgos Priorizados',
    description: 'Lista refinada de insights y quiebres descubiertos, ordenados según impacto en la experiencia del cliente y viabilidad técnica de cara al desarrollo ágil.',
    type: 'deliverable',
    stage: 'Comprender',
    typicalTime: '1-2 días',
    bestPractice: 'Etiqueta cada hallazgo con el grado de severidad técnica y cruza la métrica para integrarlos directo al backlog técnico en Jira.'
  },
  {
    id: 'recomendaciones-accionables',
    name: 'Recomendaciones Accionables',
    description: 'Propuestas de mejoras conductuales y de rediseño detalladas listas para el traspaso formal a los equipos de UX/UI Delivery con base en el research.',
    type: 'deliverable',
    stage: 'Transversal',
    typicalTime: '1-2 días',
    bestPractice: 'No propongas recomendaciones genéricas; describe la acción precisa de diseño (p. ej. "Aumentar contraste y simplificar a 1 clic la confirmación")'
  }
];

export const ArtifactCatalog: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'interactive' | 'markdown'>('interactive');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'method' | 'deliverable'>('all');
  const [selectedStage, setSelectedStage] = useState<'all' | 'Descubrir' | 'Comprender' | 'Validar' | 'Transversal'>('all');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  const filteredItems = CATALOG_ITEMS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.bestPractice.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesStage = selectedStage === 'all' || item.stage === selectedStage;

    return matchesSearch && matchesType && matchesStage;
  });

  return (
    <div className="space-y-8" id="uxr-catalog-root">
      {/* Introduction */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-2 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-neutral-9 tracking-tight">
            Catálogo & Framework Oficial <span className="text-entel-blue-500">UXR</span>
          </h2>
          <p className="text-neutral-6 text-sm font-semibold mt-1">
            Explora las metodologías, entregables y mejores prácticas que rigen nuestro Modelo Operativo.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex bg-neutral-2 p-1 rounded-andino-medium self-start md:self-auto shrink-0 shadow-xs">
          <button
            onClick={() => setActiveTab('interactive')}
            className={`flex items-center gap-2 px-4 py-2 rounded-andino-small text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'interactive' 
                ? 'bg-neutral-0 text-entel-blue-500 shadow-sm' 
                : 'text-neutral-6 hover:text-neutral-9'
            }`}
          >
            <Layers size={14} /> Catálogo Interactivo
          </button>
          <button
            onClick={() => setActiveTab('markdown')}
            className={`flex items-center gap-2 px-4 py-2 rounded-andino-small text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'markdown' 
                ? 'bg-neutral-0 text-entel-blue-500 shadow-sm' 
                : 'text-neutral-6 hover:text-neutral-9'
            }`}
          >
            <BookOpen size={14} /> Markdown Oficial
          </button>
        </div>
      </div>

      {activeTab === 'interactive' ? (
        <div className="space-y-6">
          {/* Filters Area */}
          <div className="bg-neutral-0 border border-neutral-3/70 p-5 rounded-andino-medium shadow-xs space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-5" size={18} />
                <input
                  type="text"
                  placeholder="Buscar artefactos, métodos, entregables o buenas prácticas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-neutral-1 border border-neutral-3 rounded-andino-medium focus:ring-4 focus:ring-entel-blue-50 focus:border-entel-blue-500 transition-all text-sm font-semibold outline-none text-neutral-8 placeholder-neutral-5"
                />
              </div>

              {/* Type Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 shrink-0">
                <span className="text-xs font-black text-neutral-5 uppercase tracking-wide flex items-center gap-1 shrink-0 select-none">
                  <Filter size={12} /> Tipo:
                </span>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => setSelectedType('all')}
                    className={`px-3 py-1.5 rounded-andino-rounded text-xs font-bold transition-all cursor-pointer ${
                      selectedType === 'all' 
                        ? 'bg-entel-blue-500 text-neutral-0 shadow-sm' 
                        : 'bg-neutral-1 text-neutral-6 hover:bg-neutral-2'
                    }`}
                  >
                    Todos
                  </button>
                  <button
                    onClick={() => setSelectedType('method')}
                    className={`px-3 py-1.5 rounded-andino-rounded text-xs font-bold transition-all cursor-pointer ${
                      selectedType === 'method' 
                        ? 'bg-entel-blue-500 text-neutral-0 shadow-sm' 
                        : 'bg-neutral-1 text-neutral-6 hover:bg-neutral-2'
                    }`}
                  >
                    Métodos
                  </button>
                  <button
                    onClick={() => setSelectedType('deliverable')}
                    className={`px-3 py-1.5 rounded-andino-rounded text-xs font-bold transition-all cursor-pointer ${
                      selectedType === 'deliverable' 
                        ? 'bg-entel-blue-500 text-neutral-0 shadow-sm' 
                        : 'bg-neutral-1 text-neutral-6 hover:bg-neutral-2'
                    }`}
                  >
                    Entregables
                  </button>
                </div>
              </div>
            </div>

            {/* Stage Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-neutral-2 pt-3">
              <span className="text-xs font-black text-neutral-5 uppercase tracking-wide shrink-0 select-none">
                Etapa Investigativa:
              </span>
              <div className="flex gap-1.5 overflow-x-auto shrink-0">
                {(['all', 'Descubrir', 'Comprender', 'Validar', 'Transversal'] as const).map(stage => {
                  const label = stage === 'all' ? 'Cualquiera' : stage;
                  const isActive = selectedStage === stage;
                  return (
                    <button
                      key={stage}
                      onClick={() => setSelectedStage(stage)}
                      className={`px-3 py-1 rounded-andino-small text-xs font-bold shrink-0 transition-all cursor-pointer ${
                        isActive 
                          ? 'bg-neutral-8 text-neutral-0' 
                          : 'bg-neutral-1 text-neutral-6 hover:bg-neutral-2'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results Info */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-neutral-6">
              Mostrando <span className="font-extrabold text-neutral-9">{filteredItems.length}</span> de <span className="font-extrabold text-neutral-9">{CATALOG_ITEMS.length}</span> artefactos cargados
            </span>
            {(searchTerm || selectedType !== 'all' || selectedStage !== 'all') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('all');
                  setSelectedStage('all');
                }}
                className="text-xs font-black text-entel-blue-500 hover:underline cursor-pointer"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {/* Catalog Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map(item => {
                const isExpanded = expandedItemId === item.id;
                const isMethod = item.type === 'method';

                return (
                  <motion.div
                    key={item.id}
                    layout="position"
                    onClick={() => setExpandedItemId(isExpanded ? null : item.id)}
                    className={`bg-neutral-0 border rounded-andino-medium p-5 transition-all cursor-pointer relative shadow-xs flex flex-col justify-between overflow-hidden group select-none ${
                      isExpanded 
                        ? 'ring-2 ring-entel-blue-500 border-transparent shadow-md' 
                        : 'border-neutral-2 hover:border-neutral-3 hover:translate-y-[-2px] hover:shadow-xs'
                    }`}
                  >
                    {/* Corner accent */}
                    <div className={`absolute top-0 right-0 w-3 h-3 rounded-bl-lg ${
                      isMethod ? 'bg-entel-blue-500' : 'bg-entel-orange-500'
                    }`} />

                    <div className="space-y-3">
                      {/* Badge Row */}
                      <div className="flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-andino-rounded ${
                          isMethod 
                            ? 'bg-entel-blue-50 text-entel-blue-600' 
                            : 'bg-entel-orange-100 text-entel-orange-600'
                        }`}>
                          {isMethod ? 'Método' : 'Entregable'}
                        </span>
                        
                        <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider bg-neutral-1 text-neutral-6 rounded-andino-rounded">
                          {item.stage}
                        </span>

                        <span className="text-[10px] font-mono font-medium text-neutral-4 ml-auto">
                          {item.typicalTime}
                        </span>
                      </div>

                      {/* Name */}
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-black text-neutral-9 group-hover:text-entel-blue-600 transition-colors">
                          {item.name}
                        </h3>
                        <ArrowUpRight size={16} className="text-neutral-3 group-hover:text-neutral-5 transition-colors shrink-0" />
                      </div>

                      {/* Description */}
                      <p className={`text-sm text-neutral-7 font-medium leading-relaxed ${isExpanded ? '' : 'line-clamp-2'}`}>
                        {item.description}
                      </p>
                    </div>

                    {isExpanded && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 pt-4 border-t border-neutral-2 space-y-3 bg-neutral-1/50 -mx-5 -mb-5 p-5"
                      >
                        <div className="space-y-1.5">
                          <label className="flex items-center gap-1.5 text-[10px] font-black text-neutral-5 uppercase tracking-widest leading-none">
                            <Sparkles size={11} className="text-entel-blue-500" />
                            Buena Práctica / Sugerencia
                          </label>
                          <p className="text-xs text-neutral-8 font-bold leading-relaxed">
                            {item.bestPractice}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between text-[10.5px] font-semibold text-neutral-5 pt-1.5">
                          <span>Esfuerzo Estimado: <strong>{item.typicalTime}</strong></span>
                          <span className="text-entel-blue-500 font-bold hover:underline">Házle Click para Contraer</span>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-neutral-0 border border-dashed border-neutral-3 rounded-andino-medium space-y-2">
              <p className="text-lg font-bold text-neutral-8">No encontramos ningún artefacto</p>
              <p className="text-sm text-neutral-5 max-w-sm mx-auto font-semibold">
                Intenta ajustando el filtro, cambiando la etapa o buscando otro concepto relacionado.
              </p>
            </div>
          )}

          {/* Quick Informational Guide */}
          <div className="bg-entel-blue-50 border border-entel-blue-100 p-5 rounded-andino-medium flex gap-3.5 items-start">
            <Info className="text-entel-blue-500 shrink-0 mt-0.5" size={20} />
            <div className="space-y-1">
              <h4 className="text-sm font-extrabold text-entel-blue-900">¿Cómo planifica el Chapter UXR?</h4>
              <p className="text-xs font-semibold text-neutral-8 leading-relaxed">
                Nuestras actividades se dividen estratégicamente de acuerdo al ciclo del producto. Las fases tempranas (Descubrir) requieren principalmente <strong>Benchmark</strong> u <strong>Objetivos de Desk Research</strong> para no iniciar de cero. Las fases de validación requieren testeos moderados para evaluar el riesgo de conversión e interacción de manera interactiva.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-neutral-0 border border-neutral-3/70 rounded-andino-medium shadow-xs overflow-hidden">
          {/* Header decoration */}
          <div className="bg-neutral-8 px-6 py-4 flex items-center justify-between text-neutral-0">
            <span className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-eco-green-500 animate-pulse" />
              Lectura del Framework (Original Markdown)
            </span>
            <span className="text-[10px] font-mono text-neutral-4">researchFramework.ts</span>
          </div>
          <div className="p-8 select-text overflow-y-auto max-h-[65vh] prose prose-neutral max-w-none text-neutral-8 font-medium">
            <div className="markdown-body text-sm leading-relaxed space-y-4">
              <Markdown>{RESEARCH_FRAMEWORK}</Markdown>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
