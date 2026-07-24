/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * Arquivo.....: 41_ENGINE.js
 * Versão......: 1.0.0
 * Descrição...: Motor Inteligente de Processamento
 * =====================================================================
 */

QWA.Engine = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Engine.init = function () {

  this.version = "1.0.0";

  this.started = new Date();

  Logger.log("QWA Engine iniciado.");

};

/* =====================================================================
 * Processamento Principal
 * ===================================================================== */

QWA.Engine.process = function (device) {

  if (!device) {
    return null;
  }

  var result = {

    device: device,

    telemetry: device.telemetry || {},

    alerts: [],

    kpi: {},

    recommendations: [],

    status: "ONLINE",

    severity: 0,

    processedAt: new Date()

  };

  /* ------------------------------------------------------------- */

  result.systemType = this.detectSystem(device);

  /* ------------------------------------------------------------- */

  result.rules = this.loadRules(result.systemType);

  /* ------------------------------------------------------------- */

  result.alerts = QWA.Rules.execute(device);

  /* ------------------------------------------------------------- */

  result.severity = this.calculateSeverity(result.alerts);

  /* ------------------------------------------------------------- */

  result.status = this.calculateStatus(result.severity);

  /* ------------------------------------------------------------- */

  result.kpi = this.calculateKPI(result);

  /* ------------------------------------------------------------- */

  result.recommendations = this.generateRecommendations(result);

  return result;

};

/* =====================================================================
 * Detecta automaticamente o tipo do sistema
 * ===================================================================== */

QWA.Engine.detectSystem = function (device) {

  var txt = "";

  txt += (device.type || "") + " ";

  txt += (device.profile || "") + " ";

  txt += (device.name || "") + " ";

  txt = txt.toLowerCase();

  if (txt.indexOf("torre") >= 0)
    return "COOLING_TOWER";

  if (txt.indexOf("caldeira") >= 0)
    return "BOILER";

  if (txt.indexOf("osmose") >= 0)
    return "RO";

  if (txt.indexOf("eta") >= 0)
    return "ETA";

  if (txt.indexOf("chiller") >= 0)
    return "CHILLER";

  if (txt.indexOf("efluente") >= 0)
    return "ETE";

  return "GENERIC";

};

/* =====================================================================
 * Carrega conjunto de regras
 * ===================================================================== */

QWA.Engine.loadRules = function (system) {

  switch (system) {

    case "COOLING_TOWER":
      return QWA.Config.coolingTowerRules;

    case "BOILER":
      return QWA.Config.boilerRules;

    case "RO":
      return QWA.Config.roRules;

    case "ETA":
      return QWA.Config.etaRules;

    case "CHILLER":
      return QWA.Config.chillerRules;

    case "ETE":
      return QWA.Config.eteRules;

    default:
      return QWA.Config.genericRules;

  }

};
/* =====================================================================
 * Calcula Severidade Geral
 * ===================================================================== */

QWA.Engine.calculateSeverity = function (alerts) {

  if (!alerts || alerts.length === 0) {
    return 0;
  }

  var severity = 0;

  alerts.forEach(function (alert) {

    switch (alert.severity) {

      case QWA.Level.CRITICAL:
        severity += 100;
        break;

      case QWA.Level.WARNING:
        severity += 25;
        break;

      case QWA.Level.INFO:
        severity += 5;
        break;

      default:
        severity += 1;
        break;

    }

  });

  return severity;

};

/* =====================================================================
 * Calcula Status Geral
 * ===================================================================== */

QWA.Engine.calculateStatus = function (severity) {

  if (severity >= 100)
    return "CRITICAL";

  if (severity >= 40)
    return "WARNING";

  return "ONLINE";

};

/* =====================================================================
 * Calcula KPIs
 * ===================================================================== */

QWA.Engine.calculateKPI = function (result) {

  var telemetry = result.telemetry || {};

  return {

    ph: telemetry.ph || null,

    orp: telemetry.orp || null,

    conductivity: telemetry.cond || null,

    temperature: telemetry.temp || null,

    turbidity: telemetry.turb || null,

    pressure: telemetry.pressure || null,

    flow: telemetry.flow || null,

    level: telemetry.level || null,

    consumption: telemetry.consumption || null,

    battery: telemetry.battery || null,

    signal: telemetry.rssi || null,

    alarms: result.alerts.length,

    severity: result.severity,

    status: result.status

  };

};

/* =====================================================================
 * Recomendações Inteligentes
 * ===================================================================== */

QWA.Engine.generateRecommendations = function (result) {

  var recommendations = [];

  result.alerts.forEach(function (alert) {

    switch (alert.code) {

      case "PH_LOW":

        recommendations.push(
          "Verificar dosagem de alcalinizante e calibrar o sensor de pH."
        );

        break;

      case "PH_HIGH":

        recommendations.push(
          "Verificar dosagem de ácido e ciclos de concentração."
        );

        break;

      case "COND_HIGH":

        recommendations.push(
          "Avaliar purga automática e ciclos de concentração."
        );

        break;

      case "COND_LOW":

        recommendations.push(
          "Verificar excesso de purga ou reposição de água."
        );

        break;

      case "TEMP_HIGH":

        recommendations.push(
          "Inspecionar trocador de calor e vazão do sistema."
        );

        break;

      case "FLOW_LOW":

        recommendations.push(
          "Verificar bomba, válvulas e possíveis obstruções."
        );

        break;

      case "PRESS_LOW":

        recommendations.push(
          "Inspecionar pressurização e funcionamento da bomba."
        );

        break;

      case "RSSI_LOW":

        recommendations.push(
          "Reposicionar antena ou verificar cobertura LoRa/Wi-Fi."
        );

        break;

      case "OFFLINE":

        recommendations.push(
          "Verificar alimentação elétrica e comunicação do equipamento."
        );

        break;

    }

  });

  return recommendations.filter(function(item, index, array) {
    return array.indexOf(item) === index;
  });

};
/* =====================================================================
 * Consolida Resultado
 * ===================================================================== */

QWA.Engine.buildResult = function (result) {

  return {

    version: this.version,

    processedAt: result.processedAt,

    device: {

      id: result.device.id || "",

      name: result.device.name || "",

      label: result.device.label || "",

      client: result.device.client || "",

      system: result.systemType

    },

    status: result.status,

    severity: result.severity,

    alerts: result.alerts,

    recommendations: result.recommendations,

    kpi: result.kpi

  };

};

/* =====================================================================
 * Processamento em lote
 * ===================================================================== */

QWA.Engine.processAll = function (devices) {

  if (!devices || !devices.length) {

    return [];

  }

  var results = [];

  for (var i = 0; i < devices.length; i++) {

    try {

      results.push(

        this.buildResult(

          this.process(devices[i])

        )

      );

    } catch (e) {

      Logger.log(

        "Erro ao processar dispositivo " +

        (devices[i].name || devices[i].id || i) +

        ": " +

        e

      );

    }

  }

  return results;

};

/* =====================================================================
 * Estatísticas Gerais
 * ===================================================================== */

QWA.Engine.statistics = function (results) {

  var stats = {

    total: results.length,

    online: 0,

    warning: 0,

    critical: 0,

    alerts: 0

  };

  results.forEach(function (item) {

    stats.alerts += item.alerts.length;

    switch (item.status) {

      case "ONLINE":
        stats.online++;
        break;

      case "WARNING":
        stats.warning++;
        break;

      case "CRITICAL":
        stats.critical++;
        break;

    }

  });

  return stats;

};

/* =====================================================================
 * Fim do módulo
 * ===================================================================== */
