import type { ImageMetadata } from 'astro';

const images = import.meta.glob<ImageMetadata>('./assets/archivo/*.webp', {
  eager: true,
  import: 'default',
});

function photograph(file: string, es: string, en: string) {
  const image = images[`./assets/archivo/${file}.webp`];
  if (!image) throw new Error(`Missing archive image: ${file}`);
  return { image, title: { es, en } };
}

export const cover = photograph('mercado', 'Market Intelligence de Omnia', 'Omnia Market Intelligence');

export const platform = [
  photograph('inicio', 'Pantalla de inicio del chat', 'Chat home screen'),
  cover,
  photograph('analisis-chat', 'Análisis de un archivo desde el chat', 'File analysis from the chat'),
  photograph('flujo', 'Diagrama de un flujo de investigación', 'Investigation workflow diagram'),
  photograph('comunidad', 'Agentes compartidos en la comunidad', 'Agents shared by the community'),
  photograph('conectores', 'Panel de conectores MCP', 'MCP connectors panel'),
  photograph('veredicto-chat', 'Veredicto del análisis en el chat', 'Analysis verdict in the chat'),
  photograph('herramientas', 'Herramientas disponibles en el chat', 'Tools available in the chat'),
  photograph('grafico-cve', 'Gráfico de vulnerabilidades publicadas', 'Chart of disclosed vulnerabilities'),
  photograph('informe-chat', 'Informe generado desde una conversación', 'Report generated from a conversation'),
  photograph('tabla-cve', 'Tabla de vulnerabilidades publicadas', 'Table of disclosed vulnerabilities'),
  photograph('informe-grafico', 'Gráfico en el panel del informe', 'Chart in the report panel'),
  photograph('informe-ejecutivo', 'Resumen ejecutivo del informe de amenazas', 'Threat report executive summary'),
  photograph('informe-tabla', 'Tabla de vulnerabilidades en el informe', 'Vulnerability table in the report'),
  photograph('ficha-extension', 'Ficha de una extensión de Visual Studio Code', 'Visual Studio Code extension profile'),
  photograph('grafo-extension', 'Grafo de relaciones de una extensión', 'Extension relationship graph'),
  photograph('decodificacion', 'Una cadena decodificada en el chat', 'A string decoded in the chat'),
  photograph('poema', 'Lectura del texto recuperado', 'Reading the recovered text'),
  photograph('borrador-flujo', 'Borrador del flujo de investigación', 'Investigation workflow draft'),
  photograph('etapas-flujo', 'Etapas del flujo de investigación', 'Stages of the investigation workflow'),
  photograph('vista-flujo', 'Vista general del flujo y sus ramas', 'Workflow overview and branches'),
  photograph('informe-apt', 'Informe de inteligencia sobre APT38', 'APT38 threat intelligence report'),
  photograph('hallazgos-archivo', 'Hallazgos del análisis de un archivo', 'Findings from a file analysis'),
  photograph('analisis-archivo', 'Ficha de análisis de un ejecutable', 'Executable analysis overview'),
  photograph('informe-archivo', 'Informe ejecutivo del análisis de un archivo', 'File analysis executive report'),
  photograph('motores-analisis', 'Detalle de los motores de análisis', 'Analysis engine details'),
  photograph('comunidad-flujos', 'Flujos compartidos en la comunidad', 'Workflows shared by the community'),
];

export const senate = [
  photograph('entrega-senado', 'Alejandro interviene en la ceremonia de entrega', 'Alejandro speaking at the awards ceremony'),
  photograph('exterior-senado', 'Foto de grupo frente al Senado', 'Group photo outside the Spanish Senate'),
];

export const press = [
  {
    source: 'Computerworld',
    date: '2026-05-06',
    title: { es: 'Entrevista con Alejandro García Peláez sobre Omniasec', en: 'Interview with Alejandro García Peláez about Omniasec' },
    url: 'https://www.computerworld.es/article/4167695/alejandro-garcia-pelaez-omniasec-en-ciberseguridad-el-valor-ya-no-esta-en-una-herramienta-sino-en-hacer-que-todo-funcione-como-un-sistema.html',
  },
  {
    source: 'CCII',
    date: '2026-03-20',
    title: { es: 'Crónica oficial de la entrega de premios en el Senado', en: 'Official account of the awards ceremony at the Senate' },
    url: 'https://ccii.es/noticias/827-la-ingenieria-informatica-entrega-sus-premios-nacionales-en-el-senado-de-espana',
  },
  {
    source: 'GNOSS',
    date: '2026-03-20',
    title: { es: 'Omnia recibe el Premio Nacional de Ingeniería Informática', en: 'Omnia receives the National Computer Engineering Award' },
    url: 'https://gnoss.com/recurso/gnoss-entrega-el-premio-dentro-de-la-categoria/8498b835-1f25-3ea5-2b47-b98ae19bc51f',
  },
  {
    source: 'Aula Magna',
    date: '2026-03-10',
    title: { es: 'Presentación de Omnia en la Hackersweek de la UMA', en: 'Omnia presentation at the University of Málaga’s Hackersweek' },
    url: 'https://www.aulamagna.com.es/la-escuela-de-informatica-de-la-uma-celebra-su-semana-cultural-con-charlas-de-ciberseguridad-inteligencia-artificial-y-una-competicion-de-hacking-final/',
  },
  {
    source: 'SUR in English',
    date: '2026-02-20',
    title: { es: 'El premio nacional y el paso de Omnia a empresa', en: 'Omnia’s national award and transition to a start-up' },
    url: 'https://www.surinenglish.com/malaga/malaga-city/omnia-the-project-born-googles-basement-becomes-20260220130551-nt.html',
  },
  {
    source: 'SUR in English',
    date: '2025-09-29',
    title: { es: 'Reportaje sobre Omnia durante su desarrollo', en: 'A visit to Omnia while it was still in development' },
    url: 'https://www.surinenglish.com/malaga/malaga-city/inside-googles-basement-malaga-bernardo-quintero-and-20250929151803-nt.html',
  },
];
