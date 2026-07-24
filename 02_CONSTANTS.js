/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 02_CONSTANTS.js
 * Descrição...: Constantes globais da plataforma
 * Versão......: 3.0.0
 * Dependência.: 00_QWA.js
 * =====================================================================
 */

QWA.Constants = {};

/* =====================================================================
 * Informações do Sistema
 * ===================================================================== */

QWA.Constants.SYSTEM = {

  NAME: "QWA",

  FULL_NAME: "Quântica Water Analytics com IA",

  VERSION: "3.0.0",

  BUILD: "2026.07",

  ENGINE: "QWA Engine v2"

};

/* =====================================================================
 * Ambientes
 * ===================================================================== */

QWA.Constants.ENVIRONMENT = {

  DEVELOPMENT: "DESENVOLVIMENTO",

  HOMOLOGATION: "HOMOLOGACAO",

  PRODUCTION: "PRODUCAO"

};

/* =====================================================================
 * Status Gerais
 * ===================================================================== */

QWA.Constants.STATUS = {

  ONLINE: "ONLINE",

  OFFLINE: "OFFLINE",

  NORMAL: "NORMAL",

  WARNING: "WARNING",

  CRITICAL: "CRITICAL",

  UNKNOWN: "UNKNOWN"

};

/* =====================================================================
 * Severidade
 * ===================================================================== */

QWA.Constants.SEVERITY = {

  INFO: "INFO",

  LOW: "LOW",

  MEDIUM: "MEDIUM",

  HIGH: "HIGH",

  CRITICAL: "CRITICAL"

};

/* =====================================================================
 * Prioridades
 * ===================================================================== */

QWA.Constants.PRIORITY = {

  LOW: 1,

  MEDIUM: 2,

  HIGH: 3,

  CRITICAL: 4

};

/* =====================================================================
 * Tipos de Equipamentos
 * ===================================================================== */

QWA.Constants.SYSTEM_TYPE = {

  COOLING_TOWER: "TORRE",

  BOILER: "CALDEIRA",

  CHILLER: "AGUA_GELADA",

  SOFTENER: "ABRANDADOR",

  RO: "OSMOSE_REVERSA",

  FILTER: "FILTRO",

  ETA: "ETA",

  ETE: "ETE",

  DOSING: "DOSAGEM",

  RESERVOIR: "RESERVATORIO",

  OTHER: "OUTROS"

};

/* =====================================================================
 * Comunicação
 * ===================================================================== */

QWA.Constants.COMMUNICATION = {

  CONNECTED: "CONNECTED",

  DISCONNECTED: "DISCONNECTED",

  TIMEOUT: "TIMEOUT",

  ERROR: "ERROR"

};
/* =====================================================================
 * Chaves de Telemetria
 * ===================================================================== */

QWA.Constants.TELEMETRY = {

  TEMPERATURE: "temperature",

  PH: "ph",

  ORP: "orp",

  CONDUCTIVITY: "conductivity",

  TURBIDITY: "turbidity",

  PRESSURE: "pressure",

  FLOW: "flow",

  LEVEL: "level",

  VOLUME: "volume",

  RSSI: "rssi",

  BATTERY: "battery",

  VOLTAGE: "voltage",

  CURRENT: "current",

  POWER: "power",

  ENERGY: "energy",

  STATUS: "status",

  TIMESTAMP: "ts"

};

/* =====================================================================
 * Códigos de Alerta
 * ===================================================================== */

QWA.Constants.ALERT = {

  OFFLINE: "OFFLINE",

  RSSI_LOW: "RSSI_LOW",

  BATTERY_LOW: "BATTERY_LOW",

  PH_LOW: "PH_LOW",

  PH_HIGH: "PH_HIGH",

  ORP_LOW: "ORP_LOW",

  ORP_HIGH: "ORP_HIGH",

  COND_LOW: "COND_LOW",

  COND_HIGH: "COND_HIGH",

  FLOW_LOW: "FLOW_LOW",

  FLOW_HIGH: "FLOW_HIGH",

  PRESS_LOW: "PRESS_LOW",

  PRESS_HIGH: "PRESS_HIGH",

  LEVEL_LOW: "LEVEL_LOW",

  LEVEL_HIGH: "LEVEL_HIGH",

  TEMPERATURE_LOW: "TEMP_LOW",

  TEMPERATURE_HIGH: "TEMP_HIGH"

};

/* =====================================================================
 * Tipos de KPI
 * ===================================================================== */

QWA.Constants.KPI = {

  HEALTH: "health",

  SCORE: "score",

  COMMUNICATION: "communication",

  AVAILABILITY: "availability",

  RELIABILITY: "reliability"

};

/* =====================================================================
 * Tipos de Relatórios
 * ===================================================================== */

QWA.Constants.REPORT = {

  EXECUTIVE: "executive",

  OPERATIONAL: "operational",

  TECHNICAL: "technical",

  DASHBOARD: "dashboard",

  DAILY: "daily",

  WEEKLY: "weekly",

  MONTHLY: "monthly"

};

/* =====================================================================
 * Formatos de Exportação
 * ===================================================================== */

QWA.Constants.EXPORT = {

  PDF: "PDF",

  HTML: "HTML",

  JSON: "JSON",

  CSV: "CSV"

};

/* =====================================================================
 * Idiomas
 * ===================================================================== */

QWA.Constants.LANGUAGE = {

  PT_BR: "pt-BR",

  EN_US: "en-US",

  ES_ES: "es-ES"

};
/* =====================================================================
 * Cache
 * ===================================================================== */

QWA.Constants.CACHE = {

  TELEMETRY: "telemetry",

  DEVICES: "devices",

  DASHBOARD: "dashboard",

  REPORTS: "reports",

  TOKEN: "token"

};

/* =====================================================================
 * Tipos de Log
 * ===================================================================== */

QWA.Constants.LOG = {

  DEBUG: "DEBUG",

  INFO: "INFO",

  WARNING: "WARNING",

  ERROR: "ERROR",

  CRITICAL: "CRITICAL"

};

/* =====================================================================
 * Cores Padrão
 * ===================================================================== */

QWA.Constants.COLOR = {

  GREEN: "#28A745",

  YELLOW: "#FFC107",

  ORANGE: "#FD7E14",

  RED: "#DC3545",

  BLUE: "#0D6EFD",

  GRAY: "#6C757D"

};

/* =====================================================================
 * Símbolos
 * ===================================================================== */

QWA.Constants.SYMBOL = {

  DEGREE: "°C",

  PERCENT: "%",

  PPM: "ppm",

  MSCM: "mS/cm",

  USCM: "µS/cm",

  LPH: "L/h",

  M3H: "m³/h",

  BAR: "bar",

  MV: "mV",

  LITERS: "L"

};

/* =====================================================================
 * Valores Padrão
 * ===================================================================== */

QWA.Constants.DEFAULT = {

  STRING: "",

  NUMBER: 0,

  BOOLEAN: false,

  ARRAY: [],

  OBJECT: {},

  DATE: null

};

/* =====================================================================
 * Funções Auxiliares
 * ===================================================================== */

QWA.Constants.isValidStatus = function(status) {

  return Object.keys(QWA.Constants.STATUS)
    .some(function(key) {

      return QWA.Constants.STATUS[key] === status;

    });

};

QWA.Constants.isValidSeverity = function(severity) {

  return Object.keys(QWA.Constants.SEVERITY)
    .some(function(key) {

      return QWA.Constants.SEVERITY[key] === severity;

    });

};

QWA.Constants.isValidReport = function(type) {

  return Object.keys(QWA.Constants.REPORT)
    .some(function(key) {

      return QWA.Constants.REPORT[key] === type;

    });

};

/* =====================================================================
 * Congela as Constantes
 * ===================================================================== */

if (typeof Object.freeze === "function") {

  Object.freeze(QWA.Constants.SYSTEM);
  Object.freeze(QWA.Constants.ENVIRONMENT);
  Object.freeze(QWA.Constants.STATUS);
  Object.freeze(QWA.Constants.SEVERITY);
  Object.freeze(QWA.Constants.PRIORITY);
  Object.freeze(QWA.Constants.SYSTEM_TYPE);
  Object.freeze(QWA.Constants.COMMUNICATION);
  Object.freeze(QWA.Constants.TELEMETRY);
  Object.freeze(QWA.Constants.ALERT);
  Object.freeze(QWA.Constants.KPI);
  Object.freeze(QWA.Constants.REPORT);
  Object.freeze(QWA.Constants.EXPORT);
  Object.freeze(QWA.Constants.LANGUAGE);
  Object.freeze(QWA.Constants.CACHE);
  Object.freeze(QWA.Constants.LOG);
  Object.freeze(QWA.Constants.COLOR);
  Object.freeze(QWA.Constants.SYMBOL);
  Object.freeze(QWA.Constants.DEFAULT);

}

/* =====================================================================
 * Fim do Arquivo
 * ===================================================================== */