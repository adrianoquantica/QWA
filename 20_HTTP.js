/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 20_HTTP.js
 * Descrição...: Camada HTTP da Plataforma
 * Versão......: 3.0.0
 * Dependências:
 *   - 00_QWA.js
 *   - 01_CONFIG.js
 *   - 02_CONSTANTS.js
 *   - 02_CORE.js
 * =====================================================================
 */

QWA.Http = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Http.initialize = function () {

  this.baseUrl = QWA.Config.get("thingsboard.url");

  this.timeout = QWA.Config.get("api.timeout", 30000);

  this.retries = QWA.Config.get("api.retries", 3);

  this.retryDelay = QWA.Config.get("api.retryDelay", 1000);

  this.defaultHeaders = {

    "Accept": "application/json",

    "Content-Type": "application/json"

  };

  return this;

};

/* =====================================================================
 * Cabeçalhos
 * ===================================================================== */

QWA.Http.headers = function(token){

  var headers = {};

  for(var k in this.defaultHeaders){

    headers[k] = this.defaultHeaders[k];

  }

  if(token){

    headers.Authorization = "Bearer " + token;

  }

  return headers;

};

/* =====================================================================
 * Monta URL
 * ===================================================================== */

QWA.Http.url = function(endpoint){

  if(!endpoint){

    return this.baseUrl;

  }

  if(endpoint.indexOf("http") === 0){

    return endpoint;

  }

  return this.baseUrl + endpoint;

};

/* =====================================================================
 * Opções da Requisição
 * ===================================================================== */

QWA.Http.options = function(method, payload, token){

  var options = {

    method: method,

    headers: this.headers(token),

    muteHttpExceptions: true

  };

  if(payload !== undefined && payload !== null){

    options.payload = JSON.stringify(payload);

  }

  return options;

};
/* =====================================================================
 * Requisição HTTP
 * ===================================================================== */

QWA.Http.request = function(method, endpoint, payload, token){

  var url = this.url(endpoint);

  var options = this.options(method, payload, token);

  var attempt = 0;

  var response;

  while(attempt < this.retries){

    try{

      response = UrlFetchApp.fetch(url, options);

      return this.parse(response);

    }
    catch(error){

      attempt++;

      if(attempt >= this.retries){

        throw error;

      }

      Utilities.sleep(this.retryDelay);

    }

  }

};

/* =====================================================================
 * Processa Resposta
 * ===================================================================== */

QWA.Http.parse = function(response){

  var code = response.getResponseCode();

  var body = response.getContentText();

  var json = null;

  try{

    json = body ? JSON.parse(body) : null;

  }
  catch(e){

    json = body;

  }

  return {

    success: code >= 200 && code < 300,

    status: code,

    body: body,

    data: json,

    response: response

  };

};

/* =====================================================================
 * GET
 * ===================================================================== */

QWA.Http.get = function(endpoint, token){

  return this.request(

    "get",

    endpoint,

    null,

    token

  );

};

/* =====================================================================
 * POST
 * ===================================================================== */

QWA.Http.post = function(endpoint, payload, token){

  return this.request(

    "post",

    endpoint,

    payload,

    token

  );

};

/* =====================================================================
 * PUT
 * ===================================================================== */

QWA.Http.put = function(endpoint, payload, token){

  return this.request(

    "put",

    endpoint,

    payload,

    token

  );

};

/* =====================================================================
 * DELETE
 * ===================================================================== */

QWA.Http.del = function(endpoint, token){

  return this.request(

    "delete",

    endpoint,

    null,

    token

  );

};
/* =====================================================================
 * Download
 * ===================================================================== */

QWA.Http.download = function(endpoint, token){

  var response = this.get(endpoint, token);

  if(!response.success){

    throw new Error(
      "Falha no download. HTTP " + response.status
    );

  }

  return response.body;

};

/* =====================================================================
 * Upload
 * ===================================================================== */

QWA.Http.upload = function(endpoint, blob, token){

  var options = {

    method: "post",

    headers: this.headers(token),

    payload: blob,

    muteHttpExceptions: true

  };

  var response = UrlFetchApp.fetch(

    this.url(endpoint),

    options

  );

  return this.parse(response);

};

/* =====================================================================
 * Teste de Conectividade
 * ===================================================================== */

QWA.Http.ping = function(){

  try{

    var response = UrlFetchApp.fetch(

      this.baseUrl,

      {

        method: "get",

        muteHttpExceptions: true

      }

    );

    return {

      success: true,

      status: response.getResponseCode(),

      time: new Date()

    };

  }
  catch(error){

    return {

      success: false,

      status: 0,

      message: error.message,

      time: new Date()

    };

  }

};

/* =====================================================================
 * Informações
 * ===================================================================== */

QWA.Http.info = function(){

  return {

    baseUrl: this.baseUrl,

    timeout: this.timeout,

    retries: this.retries,

    retryDelay: this.retryDelay

  };

};

/* =====================================================================
 * Registro no Core
 * ===================================================================== */

QWA.Core.register(

  "Http",

  QWA.Http

);

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Http.initialize();

/* =====================================================================
 * Fim do Arquivo
 * ===================================================================== */