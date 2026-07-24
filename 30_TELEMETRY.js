/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 30_TELEMETRY.js
 * Descrição...: Coleta e Normalização da Telemetria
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

QWA.Telemetry = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Telemetry.initialize = function(){

  this.devices = [];

  this.telemetry = {};

  this.statistics = {};

  this.lastUpdate = null;

  return this;

};

/* =====================================================================
 * Atualiza Lista de Dispositivos
 * ===================================================================== */

QWA.Telemetry.loadDevices = function(){

  var response = QWA.ThingsBoard.getDevices();

  this.devices = response.data || response;

  return this.devices;

};

/* =====================================================================
 * Lista Dispositivos
 * ===================================================================== */

QWA.Telemetry.getDevices = function(){

  if(this.devices.length === 0){

    this.loadDevices();

  }

  return this.devices;

};

/* =====================================================================
 * Obtém Telemetria
 * ===================================================================== */

QWA.Telemetry.loadDeviceTelemetry = function(deviceId, keys){

  var telemetry = QWA.ThingsBoard.getLatestTelemetry(

    deviceId,

    keys

  );

  this.telemetry[deviceId] = telemetry;

  return telemetry;

};

/* =====================================================================
 * Recupera Telemetria em Cache
 * ===================================================================== */

QWA.Telemetry.getDeviceTelemetry = function(deviceId){

  return this.telemetry[deviceId] || null;

};

/* =====================================================================
 * Verifica Existência
 * ===================================================================== */

QWA.Telemetry.hasTelemetry = function(deviceId){

  return this.telemetry.hasOwnProperty(deviceId);

};
/* =====================================================================
 * Exportação
 * ===================================================================== */

QWA.Telemetry.export = function(){

  var list = [];

  for(var deviceId in this.telemetry){

    if(!this.telemetry.hasOwnProperty(deviceId)){

      continue;

    }

    list.push(

      this.normalize(deviceId)

    );

  }

  return {

    generatedAt: new Date(),

    statistics: this.stats(),

    devices: list

  };

};

/* =====================================================================
 * Processamento Principal
 * ===================================================================== */

QWA.Telemetry.process = function(keys){

  this.refresh(keys);

  return this.export();

};

/* =====================================================================
 * Diagnóstico
 * ===================================================================== */

QWA.Telemetry.health = function(){

  return{

    module:"Telemetry",

    initialized:true,

    devices:this.devices.length,

    cached:Object.keys(this.telemetry).length,

    lastUpdate:this.lastUpdate,

    healthy:true

  };

};

/* =====================================================================
 * Registro no Core
 * ===================================================================== */

QWA.Core.register(

  "Telemetry",

  QWA.Telemetry

);

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Telemetry.initialize();

/* =====================================================================
 * Fim do Arquivo
 * ===================================================================== */