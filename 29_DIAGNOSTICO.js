/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 29_DIAGNOSTICO.js
 * Descrição...: Diagnóstico Geral da Plataforma
 * Versão......: 3.0.0
 * Dependências:
 *   - 00_QWA.js
 *   - 01_CONFIG.js
 *   - 02_CONSTANTS.js
 *   - 02_CORE.js
 *   - 10_REGISTRY.js
 *   - 20_HTTP.js
 *   - 21_THINGSBOARD.js
 * =====================================================================
 */

QWA.Diagnostics = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Diagnostics.initialize = function(){

  this.startedAt = new Date();

  this.results = {};

  return this;

};

/* =====================================================================
 * Teste do Core
 * ===================================================================== */

QWA.Diagnostics.checkCore = function(){

  return {

    module: "Core",

    ok: typeof QWA.Core !== "undefined",

    status: QWA.Core.status(),

    health: QWA.Core.health()

  };

};

/* =====================================================================
 * Teste Configuração
 * ===================================================================== */

QWA.Diagnostics.checkConfig = function(){

  return {

    module: "Config",

    ok: typeof QWA.Config !== "undefined",

    version: QWA.Config.get("sistema.versao"),

    environment: QWA.Config.get("sistema.ambiente"),

    timezone: QWA.Config.get("sistema.timezone")

  };

};

/* =====================================================================
 * Teste Constantes
 * ===================================================================== */

QWA.Diagnostics.checkConstants = function(){

  return {

    module: "Constants",

    ok: typeof QWA.Constants !== "undefined",

    version: QWA.Constants.SYSTEM.VERSION

  };

};

/* =====================================================================
 * Teste Registry
 * ===================================================================== */

QWA.Diagnostics.checkRegistry = function(){

  return {

    module: "Registry",

    ok: typeof QWA.Registry !== "undefined",

    statistics: QWA.Registry.statistics()

  };

};
/* =====================================================================
 * Teste HTTP
 * ===================================================================== */

QWA.Diagnostics.checkHttp = function(){

  return {

    module: "Http",

    ok: typeof QWA.Http !== "undefined",

    info: QWA.Http.info(),

    ping: QWA.Http.ping()

  };

};

/* =====================================================================
 * Teste ThingsBoard
 * ===================================================================== */

QWA.Diagnostics.checkThingsBoard = function(){

  return {

    module: "ThingsBoard",

    ok: typeof QWA.ThingsBoard !== "undefined",

    health: QWA.ThingsBoard.health(),

    session: QWA.ThingsBoard.info()

  };

};

/* =====================================================================
 * Teste Engine
 * ===================================================================== */

QWA.Diagnostics.checkEngine = function(){

  return {

    module: "Engine",

    ok: typeof QWA.Engine !== "undefined"

  };

};

/* =====================================================================
 * Teste KPI
 * ===================================================================== */

QWA.Diagnostics.checkKPI = function(){

  return {

    module: "KPI",

    ok: typeof QWA.KPI !== "undefined"

  };

};

/* =====================================================================
 * Teste Copilot
 * ===================================================================== */

QWA.Diagnostics.checkCopilot = function(){

  return {

    module: "Copilot",

    ok: typeof QWA.Copilot !== "undefined"

  };

};

/* =====================================================================
 * Teste Reports
 * ===================================================================== */

QWA.Diagnostics.checkReports = function(){

  return {

    module: "Reports",

    ok: typeof QWA.Reports !== "undefined"

  };

};

/* =====================================================================
 * Executa Diagnóstico Completo
 * ===================================================================== */

QWA.Diagnostics.run = function(){

  this.results = {

    generatedAt: new Date(),

    core: this.checkCore(),

    config: this.checkConfig(),

    constants: this.checkConstants(),

    registry: this.checkRegistry(),

    http: this.checkHttp(),

    thingsboard: this.checkThingsBoard(),

    engine: this.checkEngine(),

    kpi: this.checkKPI(),

    copilot: this.checkCopilot(),

    reports: this.checkReports()

  };

  return this.results;

};
/* =====================================================================
 * Resumo Executivo
 * ===================================================================== */

QWA.Diagnostics.summary = function(){

  if(!this.results.generatedAt){

    this.run();

  }

  var total = 0;

  var ok = 0;

  for(var key in this.results){

    if(key === "generatedAt"){

      continue;

    }

    total++;

    if(this.results[key].ok){

      ok++;

    }

  }

  return {

    generatedAt: this.results.generatedAt,

    totalModules: total,

    approved: ok,

    failed: total - ok,

    success: (ok === total)

  };

};

/* =====================================================================
 * Exportação
 * ===================================================================== */

QWA.Diagnostics.export = function(){

  return {

    summary: this.summary(),

    details: this.results

  };

};

/* =====================================================================
 * Registro no Core
 * ===================================================================== */

QWA.Core.register(

  "Diagnostics",

  QWA.Diagnostics

);

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Diagnostics.initialize();

/* =====================================================================
 * Fim do Arquivo
 * ===================================================================== */