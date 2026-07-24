/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * Arquivo.....: 40_RULES.gs
 * Versão......: 2.0.0
 * Descrição...: Motor de regras e alarmes
 * Dependência.: 00_QWA.gs
 * =====================================================================
 */

QWA.Rules = {};

/* =====================================================================
 * Estados Operacionais
 * ===================================================================== */

QWA.Rules.DeviceState = {

  ONLINE: "ONLINE",

  OFFLINE: "OFFLINE",

  WARNING: "WARNING",

  CRITICAL: "CRITICAL"

};

/* =====================================================================
 * Avaliação Geral do Equipamento
 * ===================================================================== */

QWA.Rules.evaluateDevice = function (device, telemetry) {

  if (!telemetry) {

    return {

      status: QWA.Rules.DeviceState.OFFLINE,

      alarms: ["Sem telemetria"]

    };

  }

  var alarms = [];

  var status = QWA.Rules.DeviceState.ONLINE;

  /* --------------------------------------------------------------- */

  if (telemetry.lastUpdate) {

    var diff = (new Date().getTime() - new Date(telemetry.lastUpdate).getTime()) / 1000;

    if (diff > CONFIG.DEVICE_OFFLINE_SECONDS) {

      status = QWA.Rules.DeviceState.OFFLINE;

      alarms.push("Equipamento Offline");

    }

  }

  /* --------------------------------------------------------------- */

  if (telemetry.battery !== undefined) {

    if (telemetry.battery < CONFIG.BATTERY_CRITICAL) {

      status = QWA.Rules.DeviceState.CRITICAL;

      alarms.push("Bateria crítica");

    } else if (telemetry.battery < CONFIG.BATTERY_WARNING) {

      if (status !== QWA.Rules.DeviceState.CRITICAL) {

        status = QWA.Rules.DeviceState.WARNING;

      }

      alarms.push("Bateria baixa");

    }

  }

  /* --------------------------------------------------------------- */

  if (telemetry.signal !== undefined) {

    if (telemetry.signal < CONFIG.SIGNAL_CRITICAL) {

      status = QWA.Rules.DeviceState.CRITICAL;

      alarms.push("Sinal muito fraco");

    } else if (telemetry.signal < CONFIG.SIGNAL_WARNING) {

      if (status !== QWA.Rules.DeviceState.CRITICAL) {

        status = QWA.Rules.DeviceState.WARNING;

      }

      alarms.push("Sinal fraco");

    }

  }

  return {

    status: status,

    alarms: alarms

  };

};

/* =====================================================================
 * Regras de pH
 * ===================================================================== */

QWA.Rules.checkPH = function (value, limits) {

  if (value === null || value === undefined || value === "") {

    return null;

  }

  var result = {

    variable: "pH",

    value: value,

    level: "OK",

    message: ""

  };

  if (limits.minCritical !== undefined && value < limits.minCritical) {

    result.level = "CRITICAL";

    result.message = "pH extremamente baixo";

    return result;

  }

  if (limits.maxCritical !== undefined && value > limits.maxCritical) {

    result.level = "CRITICAL";

    result.message = "pH extremamente alto";

    return result;

  }

  if (limits.min !== undefined && value < limits.min) {

    result.level = "WARNING";

    result.message = "pH abaixo do ideal";

    return result;

  }

  if (limits.max !== undefined && value > limits.max) {

    result.level = "WARNING";

    result.message = "pH acima do ideal";

    return result;

  }

  result.message = "pH normal";

  return result;

};

/* =====================================================================
 * Regras de Condutividade
 * ===================================================================== */

QWA.Rules.checkConductivity = function (value, limits) {

  if (value === null || value === undefined || value === "") {

    return null;

  }

  var result = {

    variable: "Condutividade",

    value: value,

    level: "OK",

    message: ""

  };

  if (limits.minCritical !== undefined && value < limits.minCritical) {

    result.level = "CRITICAL";

    result.message = "Condutividade extremamente baixa";

    return result;

  }

  if (limits.maxCritical !== undefined && value > limits.maxCritical) {

    result.level = "CRITICAL";

    result.message = "Condutividade extremamente alta";

    return result;

  }

  if (limits.min !== undefined && value < limits.min) {

    result.level = "WARNING";

    result.message = "Condutividade abaixo do limite";

    return result;

  }

  if (limits.max !== undefined && value > limits.max) {

    result.level = "WARNING";

    result.message = "Condutividade acima do limite";

    return result;

  }

  result.message = "Condutividade normal";

  return result;

};

/* =====================================================================
 * Regras de Cloro
 * ===================================================================== */

QWA.Rules.checkChlorine = function (value, limits) {

  if (value === null || value === undefined || value === "") {

    return null;

  }

  var result = {

    variable: "Cloro",

    value: value,

    level: "OK",

    message: ""

  };

  if (limits.minCritical !== undefined && value < limits.minCritical) {

    result.level = "CRITICAL";

    result.message = "Cloro extremamente baixo";

    return result;

  }
    if (limits.maxCritical !== undefined && value > limits.maxCritical) {

    result.level = "CRITICAL";

    result.message = "Cloro extremamente alto";

    return result;

  }

  if (limits.min !== undefined && value < limits.min) {

    result.level = "WARNING";

    result.message = "Cloro abaixo do ideal";

    return result;

  }

  if (limits.max !== undefined && value > limits.max) {

    result.level = "WARNING";

    result.message = "Cloro acima do ideal";

    return result;

  }

  result.message = "Cloro normal";

  return result;

};

/* =====================================================================
 * Verificação de Comunicação
 * ===================================================================== */

QWA.Rules.checkOffline = function (device) {

  if (!device.telemetry) return;

  if (!device.telemetry.ts) return;

  var now = new Date().getTime();

  var last = new Date(device.telemetry.ts).getTime();

  var diff = (now - last) / 1000;

  if (diff <= QWA.Config.rules.offlineSeconds) {

    return;

  }

  this.addAlert(

    device,

    QWA.Level.CRITICAL,

    "OFFLINE",

    "Equipamento sem comunicação."

  );

};

/* =====================================================================
 * RSSI
 * ===================================================================== */

QWA.Rules.checkRSSI = function (device) {

  if (!this.isValidNumber(device.telemetry.rssi)) return;

  var rssi = Number(device.telemetry.rssi);

  if (rssi <= 0) return;

  if (rssi >= QWA.Config.rules.rssiMin) return;

  this.addAlert(device, {

    code: "RSSI_LOW",

    severity: QWA.Level.WARNING,

    category: QWA.Category.COMMUNICATION,

    title: "Sinal fraco",

    value: rssi,

    limit: QWA.Config.rules.rssiMin

  });

};

/* =====================================================================
 * pH
 * ===================================================================== */

QWA.Rules.checkPH = function (device) {

  if (!this.isValidNumber(device.telemetry.ph)) return;

  var ph = Number(device.telemetry.ph);

  if (ph <= 0) return;

  if (ph < QWA.Config.rules.phMin) {

    this.addAlert(device, {

      code: "PH_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "pH Baixo",

      value: ph,

      limit: QWA.Config.rules.phMin

    });

  }

  if (ph > QWA.Config.rules.phMax) {

    this.addAlert(device, {

      code: "PH_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "pH Alto",

      value: ph,

      limit: QWA.Config.rules.phMax

    });

  }

};

/* =====================================================================
 * ORP
 * ===================================================================== */

QWA.Rules.checkORP = function (device) {

  if (!this.isValidNumber(device.telemetry.orp)) return;

  var orp = Number(device.telemetry.orp);

  if (orp <= 0) return;

  if (orp < QWA.Config.rules.orpMin) {

    this.addAlert(device, {

      code: "ORP_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "ORP Baixo",

      value: orp,

      limit: QWA.Config.rules.orpMin

    });

  }

};
/* =====================================================================
 * Condutividade
 * ===================================================================== */

QWA.Rules.checkConductivity = function (device) {

  if (!this.isValidNumber(device.telemetry.cond)) return;

  var cond = Number(device.telemetry.cond);

  if (cond <= 0) return;

  if (cond < QWA.Config.rules.condMin) {

    this.addAlert(device, {

      code: "COND_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "Condutividade Baixa",

      value: cond,

      limit: QWA.Config.rules.condMin

    });

  }

  if (cond > QWA.Config.rules.condMax) {

    this.addAlert(device, {

      code: "COND_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "Condutividade Alta",

      value: cond,

      limit: QWA.Config.rules.condMax

    });

  }

};

/* =====================================================================
 * Temperatura
 * ===================================================================== */

QWA.Rules.checkTemperature = function (device) {

  if (!this.isValidNumber(device.telemetry.temp)) return;

  var temp = Number(device.telemetry.temp);

  if (temp < QWA.Config.rules.tempMin) {

    this.addAlert(device, {

      code: "TEMP_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "Temperatura Baixa",

      value: temp,

      limit: QWA.Config.rules.tempMin

    });

  }

  if (temp > QWA.Config.rules.tempMax) {

    this.addAlert(device, {

      code: "TEMP_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "Temperatura Alta",

      value: temp,

      limit: QWA.Config.rules.tempMax

    });

  }

};

/* =====================================================================
 * Turbidez
 * ===================================================================== */

QWA.Rules.checkTurbidity = function (device) {

  if (!this.isValidNumber(device.telemetry.turb)) return;

  var turb = Number(device.telemetry.turb);

  if (turb > QWA.Config.rules.turbidityMax) {

    this.addAlert(device, {

      code: "TURB_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.WATER,

      title: "Turbidez Elevada",

      value: turb,

      limit: QWA.Config.rules.turbidityMax

    });

  }

};

/* =====================================================================
 * Pressão
 * ===================================================================== */

QWA.Rules.checkPressure = function (device) {

  if (!this.isValidNumber(device.telemetry.pressure)) return;

  var pressure = Number(device.telemetry.pressure);

  if (pressure < QWA.Config.rules.pressureMin) {

    this.addAlert(device, {

      code: "PRESS_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Pressão Baixa",

      value: pressure,

      limit: QWA.Config.rules.pressureMin

    });

  }

  if (pressure > QWA.Config.rules.pressureMax) {

    this.addAlert(device, {

      code: "PRESS_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Pressão Alta",

      value: pressure,

      limit: QWA.Config.rules.pressureMax

    });

  }

};

/* =====================================================================
 * Vazão
 * ===================================================================== */

QWA.Rules.checkFlow = function (device) {

  if (!this.isValidNumber(device.telemetry.flow)) return;

  var flow = Number(device.telemetry.flow);

  if (flow < QWA.Config.rules.flowMin) {

    this.addAlert(device, {

      code: "FLOW_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Vazão Baixa",

      value: flow,

      limit: QWA.Config.rules.flowMin

    });

  }

  if (flow > QWA.Config.rules.flowMax) {

    this.addAlert(device, {

      code: "FLOW_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Vazão Alta",

      value: flow,

      limit: QWA.Config.rules.flowMax

    });

  }

};
/* =====================================================================
 * Consumo
 * ===================================================================== */

QWA.Rules.checkConsumption = function (device) {

  if (!this.isValidNumber(device.telemetry.consumption)) return;

  var consumption = Number(device.telemetry.consumption);

  if (consumption < QWA.Config.rules.consumptionMin) {

    this.addAlert(device, {

      code: "CONS_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Consumo Abaixo do Esperado",

      value: consumption,

      limit: QWA.Config.rules.consumptionMin

    });

  }

  if (consumption > QWA.Config.rules.consumptionMax) {

    this.addAlert(device, {

      code: "CONS_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Consumo Acima do Esperado",

      value: consumption,

      limit: QWA.Config.rules.consumptionMax

    });

  }

};

/* =====================================================================
 * Nível
 * ===================================================================== */

QWA.Rules.checkLevel = function (device) {

  if (!this.isValidNumber(device.telemetry.level)) return;

  var level = Number(device.telemetry.level);

  if (level < QWA.Config.rules.levelMin) {

    this.addAlert(device, {

      code: "LEVEL_LOW",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Nível Baixo",

      value: level,

      limit: QWA.Config.rules.levelMin

    });

  }

  if (level > QWA.Config.rules.levelMax) {

    this.addAlert(device, {

      code: "LEVEL_HIGH",

      severity: QWA.Level.WARNING,

      category: QWA.Category.PROCESS,

      title: "Nível Alto",

      value: level,

      limit: QWA.Config.rules.levelMax

    });

  }

};

/* =====================================================================
 * Executa todas as regras do equipamento
 * ===================================================================== */

QWA.Rules.execute = function (device) {

  device.alerts = [];

  this.checkOffline(device);

  this.checkRSSI(device);

  this.checkPH(device);

  this.checkORP(device);

  this.checkConductivity(device);

  this.checkTemperature(device);

  this.checkTurbidity(device);

  this.checkPressure(device);

  this.checkFlow(device);

  this.checkConsumption(device);

  this.checkLevel(device);

  return device.alerts;

};

/* =====================================================================
 * Adiciona um alerta
 * ===================================================================== */

QWA.Rules.addAlert = function (device, alert) {

  if (!device.alerts) {

    device.alerts = [];

  }

  alert.timestamp = new Date();

  device.alerts.push(alert);

};

/* =====================================================================
 * Utilitário
 * ===================================================================== */

QWA.Rules.isValidNumber = function (value) {

  return value !== null &&
         value !== undefined &&
         value !== "" &&
         !isNaN(Number(value));

};
/* =====================================================================
 * Resumo das Regras
 * ===================================================================== */

QWA.Rules.summary = function (device) {

  var alerts = device.alerts || [];

  var summary = {

    total: alerts.length,

    critical: 0,

    warning: 0,

    info: 0,

    status: "ONLINE"

  };

  alerts.forEach(function (alert) {

    switch (alert.severity) {

      case QWA.Level.CRITICAL:
        summary.critical++;
        summary.status = "CRITICAL";
        break;

      case QWA.Level.WARNING:
        summary.warning++;
        if (summary.status !== "CRITICAL") {
          summary.status = "WARNING";
        }
        break;

      default:
        summary.info++;
        break;

    }

  });

  return summary;

};

/* =====================================================================
 * Exportação para Reports e Copilot
 * ===================================================================== */

QWA.Rules.export = function (device) {

  return {

    deviceId: device.id || "",

    deviceName: device.name || "",

    client: device.client || "",

    timestamp: new Date(),

    alerts: device.alerts || [],

    summary: this.summary(device)

  };

};

/* =====================================================================
 * Fim do módulo
 * ===================================================================== */