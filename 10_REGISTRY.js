/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 10_REGISTRY.js
 * Descrição...: Registro central de dispositivos e serviços
 * Versão......: 3.0.0
 * Dependências:
 *   - 00_QWA.js
 *   - 01_CONFIG.js
 *   - 02_CONSTANTS.js
 *   - 02_CORE.js
 * =====================================================================
 */

QWA.Registry = {};

/* =====================================================================
 * Estruturas
 * ===================================================================== */

QWA.Registry.devices = {};

QWA.Registry.services = {};

QWA.Registry.controllers = {};

QWA.Registry.metadata = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Registry.initialize = function () {

  this.devices = {};

  this.services = {};

  this.controllers = {};

  this.metadata = {};

  this.startedAt = new Date();

  return this;

};

/* =====================================================================
 * Registro de Dispositivos
 * ===================================================================== */

QWA.Registry.registerDevice = function(device){

  if(!device){

    throw new Error("Dispositivo inválido.");

  }

  if(!device.id){

    throw new Error("ID do dispositivo não informado.");

  }

  this.devices[device.id]=device;

  return device;

};

/* =====================================================================
 * Recupera Dispositivo
 * ===================================================================== */

QWA.Registry.getDevice = function(deviceId){

  return this.devices[deviceId] || null;

};

/* =====================================================================
 * Lista de Dispositivos
 * ===================================================================== */

QWA.Registry.getDevices = function(){

  var list=[];

  for(var id in this.devices){

    list.push(this.devices[id]);

  }

  return list;

};

/* =====================================================================
 * Quantidade de Dispositivos
 * ===================================================================== */

QWA.Registry.deviceCount = function(){

  return Object.keys(this.devices).length;

};

/* =====================================================================
 * Verifica Registro
 * ===================================================================== */

QWA.Registry.hasDevice = function(deviceId){

  return this.devices.hasOwnProperty(deviceId);

};
/* =====================================================================
 * Registro de Serviços
 * ===================================================================== */

QWA.Registry.registerService = function(name, service){

  if(!name){

    throw new Error("Nome do serviço não informado.");

  }

  this.services[name] = service;

  return service;

};

/* =====================================================================
 * Recupera Serviço
 * ===================================================================== */

QWA.Registry.getService = function(name){

  return this.services[name] || null;

};

/* =====================================================================
 * Lista Serviços
 * ===================================================================== */

QWA.Registry.getServices = function(){

  var list = [];

  for(var name in this.services){

    list.push({

      name: name,

      service: this.services[name]

    });

  }

  return list;

};

/* =====================================================================
 * Registro de Controladores
 * ===================================================================== */

QWA.Registry.registerController = function(name, controller){

  if(!name){

    throw new Error("Nome do controlador não informado.");

  }

  this.controllers[name] = controller;

  return controller;

};

/* =====================================================================
 * Recupera Controlador
 * ===================================================================== */

QWA.Registry.getController = function(name){

  return this.controllers[name] || null;

};

/* =====================================================================
 * Metadados
 * ===================================================================== */

QWA.Registry.setMetadata = function(key, value){

  this.metadata[key] = value;

  return value;

};

QWA.Registry.getMetadata = function(key){

  return this.metadata[key];

};

QWA.Registry.getAllMetadata = function(){

  return this.metadata;

};

/* =====================================================================
 * Remoção
 * ===================================================================== */

QWA.Registry.removeDevice = function(deviceId){

  if(this.hasDevice(deviceId)){

    delete this.devices[deviceId];

    return true;

  }

  return false;

};

QWA.Registry.removeService = function(name){

  if(this.services[name]){

    delete this.services[name];

    return true;

  }

  return false;

};

QWA.Registry.removeController = function(name){

  if(this.controllers[name]){

    delete this.controllers[name];

    return true;

  }

  return false;

};
/* =====================================================================
 * Limpeza do Registro
 * ===================================================================== */

QWA.Registry.clear = function(){

  this.devices = {};

  this.services = {};

  this.controllers = {};

  this.metadata = {};

  return this;

};

/* =====================================================================
 * Estatísticas
 * ===================================================================== */

QWA.Registry.statistics = function(){

  return {

    devices: Object.keys(this.devices).length,

    services: Object.keys(this.services).length,

    controllers: Object.keys(this.controllers).length,

    metadata: Object.keys(this.metadata).length,

    startedAt: this.startedAt

  };

};

/* =====================================================================
 * Exportação
 * ===================================================================== */

QWA.Registry.export = function(){

  return {

    generatedAt: new Date(),

    statistics: this.statistics(),

    devices: this.getDevices(),

    services: this.getServices(),

    metadata: this.getAllMetadata()

  };

};

/* =====================================================================
 * Diagnóstico
 * ===================================================================== */

QWA.Registry.health = function(){

  return {

    initialized: this.startedAt instanceof Date,

    devices: this.deviceCount(),

    services: Object.keys(this.services).length,

    controllers: Object.keys(this.controllers).length,

    healthy: true

  };

};

/* =====================================================================
 * Registro Automático no Core
 * ===================================================================== */

QWA.Core.register(

  "Registry",

  QWA.Registry

);

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Registry.initialize();

/* =====================================================================
 * Fim do Arquivo
 * ===================================================================== */