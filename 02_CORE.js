/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 02_CORE.js
 * Descrição...: Núcleo da Plataforma
 * Versão......: 3.0.0
 * Dependências:
 *   - 00_QWA.js
 *   - 01_CONFIG.js
 *   - 02_CONSTANTS.js
 * =====================================================================
 */

QWA.Core = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Core.initialize = function () {

  this.startTime = new Date();

  this.version = QWA.Config.get("sistema.versao");

  this.build = QWA.Config.get("sistema.build");

  this.environment = QWA.Config.get("sistema.ambiente");

  this.debug = QWA.Config.get("sistema.debug");

  this.modules = {};

  this.initialized = true;

  if (this.debug) {

    Logger.log(
      "[QWA] Core inicializado - Versão " +
      this.version
    );

  }

  return this;

};

/* =====================================================================
 * Registro de Módulos
 * ===================================================================== */

QWA.Core.register = function (name, module) {

  if (!name) {

    throw new Error("Nome do módulo não informado.");

  }

  this.modules[name] = module;

  return module;

};

/* =====================================================================
 * Recupera Módulo
 * ===================================================================== */

QWA.Core.module = function (name) {

  return this.modules[name] || null;

};

/* =====================================================================
 * Verifica Registro
 * ===================================================================== */

QWA.Core.hasModule = function (name) {

  return this.modules.hasOwnProperty(name);

};

/* =====================================================================
 * Informações do Sistema
 * ===================================================================== */

QWA.Core.info = function () {

  return {

    nome: QWA.Constants.SYSTEM.NAME,

    versao: this.version,

    build: this.build,

    ambiente: this.environment,

    iniciadoEm: this.startTime,

    modulos: Object.keys(this.modules)

  };

};

/* =====================================================================
 * Status
 * ===================================================================== */

QWA.Core.status = function () {

  return {

    initialized: this.initialized === true,

    modules: Object.keys(this.modules).length,

    debug: this.debug

  };

};
/* =====================================================================
 * Execução Segura
 * ===================================================================== */

QWA.Core.execute = function(callback, context) {

  if (typeof callback !== "function") {

    throw new Error("Função inválida.");

  }

  try {

    return callback.call(context || this);

  } catch (error) {

    this.log(

      QWA.Constants.LOG.ERROR,

      error.message,

      error

    );

    throw error;

  }

};

/* =====================================================================
 * Log Centralizado
 * ===================================================================== */

QWA.Core.log = function(level, message, details) {

  if (!QWA.Config.get("log.enabled", true)) {

    return;

  }

  var entry = {

    timestamp: new Date(),

    level: level || QWA.Constants.LOG.INFO,

    message: message || "",

    details: details || null

  };

  Logger.log(JSON.stringify(entry));

};

/* =====================================================================
 * Temporizador
 * ===================================================================== */

QWA.Core.timer = function(callback, context) {

  var start = new Date().getTime();

  var result = this.execute(callback, context);

  var finish = new Date().getTime();

  return {

    result: result,

    executionTime: finish - start

  };

};

/* =====================================================================
 * Health Check
 * ===================================================================== */

QWA.Core.health = function() {

  return {

    initialized: this.initialized === true,

    config: typeof QWA.Config !== "undefined",

    constants: typeof QWA.Constants !== "undefined",

    telemetry: typeof QWA.Telemetry !== "undefined",

    rules: typeof QWA.Rules !== "undefined",

    engine: typeof QWA.Engine !== "undefined",

    alerts: typeof QWA.Alerts !== "undefined",

    kpi: typeof QWA.KPI !== "undefined",

    copilot: typeof QWA.Copilot !== "undefined",

    reports: typeof QWA.Reports !== "undefined"

  };

};

/* =====================================================================
 * Inicialização dos Módulos
 * ===================================================================== */

QWA.Core.bootstrap = function() {

  var modules = [

    "Telemetry",

    "Rules",

    "Engine",

    "Alerts",

    "KPI",

    "Copilot",

    "Reports"

  ];

  for (var i = 0; i < modules.length; i++) {

    var name = modules[i];

    if (QWA[name]) {

      this.register(name, QWA[name]);

    }

  }

  return this;

};
/* =====================================================================
 * Finalização
 * ===================================================================== */

QWA.Core.shutdown = function() {

  this.log(

    QWA.Constants.LOG.INFO,

    "Encerrando QWA Core."

  );

  this.initialized = false;

  this.modules = {};

  return true;

};

/* =====================================================================
 * Reinicialização
 * ===================================================================== */

QWA.Core.restart = function() {

  this.shutdown();

  this.initialize();

  this.bootstrap();

  return this.status();

};

/* =====================================================================
 * Informações da Plataforma
 * ===================================================================== */

QWA.Core.platform = function() {

  return {

    system: QWA.Config.info(),

    status: this.status(),

    health: this.health(),

    modules: Object.keys(this.modules),

    startedAt: this.startTime,

    currentTime: new Date()

  };

};

/* =====================================================================
 * Execução Principal do QWA
 * ===================================================================== */

QWA.Core.run = function(telemetry) {

  var result = {};

  result.telemetry = telemetry || {};

  result.rules = QWA.Rules.process(result.telemetry);

  result.engine = QWA.Engine.process(result);

  result.alerts = QWA.Alerts.process(result);

  result.kpi = QWA.KPI.process(result);

  result.copilot = QWA.Copilot.process(result);

  result.report = QWA.Reports.process(result);

  return result;

};

/* =====================================================================
 * Auto Inicialização
 * ===================================================================== */

QWA.Core
  .initialize()
  .bootstrap();

/* =====================================================================
 * Fim do Arquivo
 * ===================================================================== */