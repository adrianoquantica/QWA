/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * ---------------------------------------------------------------------
 * Arquivo.....: 21_THINGSBOARD.js
 * Descrição...: Integração com a API do ThingsBoard
 * Versão......: 3.0.0
 * Dependências:
 *   - 00_QWA.js
 *   - 01_CONFIG.js
 *   - 02_CONSTANTS.js
 *   - 02_CORE.js
 *   - 20_HTTP.js
 * =====================================================================
 */

QWA.ThingsBoard = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.ThingsBoard.initialize = function () {

  this.token = null;

  this.tokenDate = null;

  this.tokenExpiration = 0;

  this.logged = false;

  return this;

};

/* =====================================================================
 * Login
 * ===================================================================== */

QWA.ThingsBoard.login = function () {

  var response = QWA.Http.post(

    QWA.Config.get("thingsboard.api.login"),

    {

      username: QWA.Config.get("thingsboard.usuario"),

      password: QWA.Config.get("thingsboard.senha")

    }

  );

  if (!response.success) {

    throw new Error(

      "Falha na autenticação ThingsBoard."

    );

  }

  this.token = response.data.token;

  this.tokenDate = new Date();

  this.logged = true;

  return this.token;

};

/* =====================================================================
 * Token
 * ===================================================================== */

QWA.ThingsBoard.getToken = function () {

  if (!this.logged) {

    this.login();

  }

  return this.token;

};

/* =====================================================================
 * Logout
 * ===================================================================== */

QWA.ThingsBoard.logout = function () {

  this.token = null;

  this.logged = false;

  this.tokenDate = null;

};

/* =====================================================================
 * Conexão
 * ===================================================================== */

QWA.ThingsBoard.isConnected = function () {

  return this.logged && this.token !== null;

};

/* =====================================================================
 * Cabeçalhos
 * ===================================================================== */

QWA.ThingsBoard.headers = function(){

  return QWA.Http.headers(

    this.getToken()

  );

};
/* =====================================================================
 * Lista Dispositivos
 * ===================================================================== */

QWA.ThingsBoard.getDevices = function(page, pageSize){

  page = page || 0;

  pageSize = pageSize || 100;

  var endpoint =

    QWA.Config.get("thingsboard.api.deviceInfos") +

    "?pageSize=" + pageSize +

    "&page=" + page +

    "&sortProperty=name" +

    "&sortOrder=ASC";

  var response = QWA.Http.get(

    endpoint,

    this.getToken()

  );

  if(!response.success){

    throw new Error(

      "Erro ao obter dispositivos."

    );

  }

  return response.data;

};

/* =====================================================================
 * Informações do Dispositivo
 * ===================================================================== */

QWA.ThingsBoard.getDevice = function(deviceId){

  var endpoint =

    QWA.Config.get("thingsboard.api.devices") +

    "/" +

    deviceId;

  var response = QWA.Http.get(

    endpoint,

    this.getToken()

  );

  if(!response.success){

    throw new Error(

      "Erro ao consultar dispositivo."

    );

  }

  return response.data;

};

/* =====================================================================
 * Atributos
 * ===================================================================== */

QWA.ThingsBoard.getAttributes = function(deviceId, scope){

  scope = scope || "SERVER_SCOPE";

  var endpoint =

    QWA.Config.get("thingsboard.api.attributes") +

    "/" +

    deviceId +

    "/values/attributes/" +

    scope;

  var response = QWA.Http.get(

    endpoint,

    this.getToken()

  );

  if(!response.success){

    throw new Error(

      "Erro ao consultar atributos."

    );

  }

  return response.data;

};

/* =====================================================================
 * Última Telemetria
 * ===================================================================== */

QWA.ThingsBoard.getLatestTelemetry = function(deviceId, keys){

  keys = keys || "";

  var endpoint =

    QWA.Config.get("thingsboard.api.telemetry") +

    "/" +

    deviceId +

    "/values/timeseries?useStrictDataTypes=true";

  if(keys){

    endpoint += "&keys=" +

      encodeURIComponent(keys);

  }

  var response = QWA.Http.get(

    endpoint,

    this.getToken()

  );

  if(!response.success){

    throw new Error(

      "Erro ao consultar telemetria."

    );

  }

  return response.data;

};

/* =====================================================================
 * Histórico de Telemetria
 * ===================================================================== */

QWA.ThingsBoard.getTelemetryHistory = function(

  deviceId,

  keys,

  startTs,

  endTs,

  limit

){

  limit = limit || 1000;

  var endpoint =

    QWA.Config.get("thingsboard.api.telemetry") +

    "/" +

    deviceId +

    "/values/timeseries";

  endpoint +=

    "?keys=" + encodeURIComponent(keys);

  endpoint +=

    "&startTs=" + startTs;

  endpoint +=

    "&endTs=" + endTs;

  endpoint +=

    "&limit=" + limit;

  endpoint +=

    "&useStrictDataTypes=true";

  var response = QWA.Http.get(

    endpoint,

    this.getToken()

  );

  if(!response.success){

    throw new Error(

      "Erro ao consultar histórico."

    );

  }

  return response.data;

};
/* =====================================================================
 * Teste de Conectividade
 * ===================================================================== */

QWA.ThingsBoard.ping = function(){

  try{

    this.getToken();

    var response = QWA.Http.get(

      "/api/auth/user",

      this.token

    );

    return{

      success:response.success,

      status:response.status,

      connected:response.success,

      timestamp:new Date()

    };

  }catch(error){

    return{

      success:false,

      connected:false,

      message:error.message,

      timestamp:new Date()

    };

  }

};

/* =====================================================================
 * Atualiza Token
 * ===================================================================== */

QWA.ThingsBoard.refresh = function(){

  this.logout();

  return this.login();

};

/* =====================================================================
 * Informações da Sessão
 * ===================================================================== */

QWA.ThingsBoard.info = function(){

  return{

    connected:this.logged,

    loginTime:this.tokenDate,

    hasToken:this.token!==null,

    server:QWA.Config.get("thingsboard.url")

  };

};

/* =====================================================================
 * Diagnóstico
 * ===================================================================== */

QWA.ThingsBoard.health = function(){

  return{

    module:"ThingsBoard",

    initialized:true,

    connected:this.isConnected(),

    authenticated:this.logged,

    token:this.token!==null,

    server:QWA.Config.get("thingsboard.url"),

    timestamp:new Date()

  };

};

/* =====================================================================
 * Registro no Core
 * ===================================================================== */

QWA.Core.register(

  "ThingsBoard",

  QWA.ThingsBoard

);

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.ThingsBoard.initialize();

/* =====================================================================
 * Fim do Arquivo
 * ===================================================================== */