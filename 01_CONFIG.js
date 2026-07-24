/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 01_CONFIG.js
 * Descrição...: Configurações globais da plataforma
 * Versão......: 3.0.0
 * Dependência.: 00_QWA.js
 * =====================================================================
 */

/**
 * =====================================================================
 * Configurações Globais
 * =====================================================================
 */

QWA.Config = {

  //=========================================================
  // Sistema
  //=========================================================
  sistema: {

    nome: "QWA",

    versao: "3.0.0",

    build: "2026.07",

    engine: "QWA Engine v2",

    ambiente: "DESENVOLVIMENTO",

    idioma: "pt-BR",

    timezone: Session.getScriptTimeZone(),

    debug: false,

    copilot: true,

    reports: true

  },

  //=========================================================
  // ThingsBoard
  //=========================================================
  thingsboard: {

    url: "http://35.222.0.11:8080",

    usuario:
      PropertiesService
        .getScriptProperties()
        .getProperty("TB_USER") || "",

    senha:
      PropertiesService
        .getScriptProperties()
        .getProperty("TB_PASSWORD") || "",

    timeout: 30000,

    api: {

      login: "/api/auth/login",

      deviceInfos: "/api/tenant/deviceInfos",

      devices: "/api/tenant/devices",

      telemetry: "/api/plugins/telemetry/DEVICE",

      attributes: "/api/plugins/telemetry/DEVICE"

    }

  },

  //=========================================================
  // Google Workspace
  //=========================================================
  google: {

    spreadsheetId: "",

    pastaRelatorios: "",

    pastaBackup: "",

    pastaLogs: ""

  },

  //=========================================================
  // Engenharia
  //=========================================================
  rules: {

    //-------------------------
    // Comunicação
    //-------------------------

    offlineMinutes: 30,

    rssiMin: 20,

    //-------------------------
    // Água
    //-------------------------

    phMin: 6.50,

    phMax: 9.00,

    orpMin: 450,

    //-------------------------
    // Reservatórios
    //-------------------------

    reservoirMin: 10,

    //-------------------------
    // Produtos
    //-------------------------

    productDays: 7

  },
    //=========================================================
  // Cache
  //=========================================================

  cache: {

    enabled: true,

    expirationMinutes: 10,

    prefix: "QWA_",

    telemetry: 5,

    devices: 30,

    dashboard: 2

  },

  //=========================================================
  // Dashboard
  //=========================================================

  dashboard: {

    autoRefresh: 300,

    pageSize: 100,

    showOffline: true,

    showAlerts: true,

    showKPIs: true,

    showRecommendations: true,

    showDiagnosis: true

  },

  //=========================================================
  // Copilot IA
  //=========================================================

  copilot: {

    enabled: true,

    language: "pt-BR",

    diagnosis: true,

    priorities: true,

    recommendations: true,

    nextActions: true

  },

  //=========================================================
  // Relatórios
  //=========================================================

  reports: {

    enabled: true,

    defaultFormat: "PDF",

    includeTelemetry: true,

    includeKPI: true,

    includeDiagnosis: true,

    includeRecommendations: true,

    includeAlerts: true,

    includeCharts: true

  },

  //=========================================================
  // API
  //=========================================================

  api: {

    timeout: 30000,

    retries: 3,

    retryDelay: 1000

  },

  //=========================================================
  // Logs
  //=========================================================

  log: {

    enabled: true,

    level: "INFO",

    saveHistory: true,

    maxEntries: 10000

  },

  //=========================================================
  // Segurança
  //=========================================================

  security: {

    validateTelemetry: true,

    validateDevice: true,

    sanitizeStrings: true

  }

};

/**
 * =====================================================================
 * Acesso às Configurações
 * =====================================================================
 */

QWA.Config.get = function(path, defaultValue) {

  if (!path) {

    return this;

  }

  var keys = path.split(".");

  var value = this;

  for (var i = 0; i < keys.length; i++) {

    if (value[keys[i]] === undefined) {

      return defaultValue;

    }

    value = value[keys[i]];

  }

  return value;

};
/**
 * =====================================================================
 * Atualização de Configurações
 * =====================================================================
 */

QWA.Config.set = function(path, value) {

  if (!path) return;

  var keys = path.split(".");

  var obj = this;

  for (var i = 0; i < keys.length - 1; i++) {

    if (typeof obj[keys[i]] !== "object") {

      obj[keys[i]] = {};

    }

    obj = obj[keys[i]];

  }

  obj[keys[keys.length - 1]] = value;

};

/**
 * =====================================================================
 * Verifica existência de configuração
 * =====================================================================
 */

QWA.Config.has = function(path) {

  return this.get(path) !== undefined;

};

/**
 * =====================================================================
 * Ambiente
 * =====================================================================
 */

QWA.Config.isDebug = function() {

  return this.sistema.debug === true;

};

QWA.Config.isProduction = function() {

  return this.sistema.ambiente === "PRODUCAO";

};

QWA.Config.isHomologation = function() {

  return this.sistema.ambiente === "HOMOLOGACAO";

};

QWA.Config.isDevelopment = function() {

  return this.sistema.ambiente === "DESENVOLVIMENTO";

};

/**
 * =====================================================================
 * Informações do Sistema
 * =====================================================================
 */

QWA.Config.info = function() {

  return {

    nome: this.sistema.nome,

    versao: this.sistema.versao,

    build: this.sistema.build,

    engine: this.sistema.engine,

    ambiente: this.sistema.ambiente,

    idioma: this.sistema.idioma,

    timezone: this.sistema.timezone,

    copilot: this.sistema.copilot,

    reports: this.sistema.reports

  };

};

/**
 * =====================================================================
 * Inicialização
 * =====================================================================
 */

QWA.Config.initialize = function() {

  if (this.isDebug()) {

    Logger.log(
      "[QWA] Configuração carregada - Versão " +
      this.sistema.versao
    );

  }

  return this;

};

/**
 * =====================================================================
 * Inicialização automática
 * =====================================================================
 */

QWA.Config.initialize();

/**
 * =====================================================================
 * Fim do Arquivo
 * =====================================================================
 */