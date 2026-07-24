/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * Arquivo.....: 43_ALERTS.js
 * Versão......: 1.0.0
 * Descrição...: Gerenciamento centralizado de alertas
 * =====================================================================
 */

QWA.Alerts = {};

/* =====================================================================
 * Inicialização
 * ===================================================================== */

QWA.Alerts.init = function () {

  this.version = "1.0.0";

  this.history = [];

};

/* =====================================================================
 * Cria um alerta
 * ===================================================================== */

QWA.Alerts.create = function (device, data) {

  return {

    id: Utilities.getUuid(),

    deviceId: device.id || "",

    deviceName: device.name || "",

    category: data.category || "GENERAL",

    code: data.code || "UNKNOWN",

    severity: data.severity || QWA.Level.INFO,

    title: data.title || "",

    message: data.message || "",

    variable: data.variable || "",

    value: data.value,

    limit: data.limit,

    active: true,

    acknowledged: false,

    createdAt: new Date(),

    updatedAt: new Date()

  };

};

/* =====================================================================
 * Evita alertas duplicados
 * ===================================================================== */

QWA.Alerts.exists = function (alerts, alert) {

  if (!alerts || alerts.length === 0) {

    return false;

  }

  for (var i = 0; i < alerts.length; i++) {

    if (
      alerts[i].deviceId === alert.deviceId &&
      alerts[i].code === alert.code &&
      alerts[i].active
    ) {

      return true;

    }

  }

  return false;

};

/* =====================================================================
 * Adiciona alerta
 * ===================================================================== */

QWA.Alerts.add = function (alerts, alert) {

  if (!alerts) {

    alerts = [];

  }

  if (!this.exists(alerts, alert)) {

    alerts.push(alert);

  }

  return alerts;

};

/* =====================================================================
 * Fecha automaticamente um alerta
 * ===================================================================== */

QWA.Alerts.close = function (alert) {

  alert.active = false;

  alert.updatedAt = new Date();

  return alert;

};
/* =====================================================================
 * Reconhecimento (ACK)
 * ===================================================================== */

QWA.Alerts.acknowledge = function (alert, user) {

  if (!alert) {

    return null;

  }

  alert.acknowledged = true;

  alert.acknowledgedBy = user || "SYSTEM";

  alert.acknowledgedAt = new Date();

  alert.updatedAt = new Date();

  return alert;

};

/* =====================================================================
 * Ordena por severidade
 * ===================================================================== */

QWA.Alerts.sort = function (alerts) {

  if (!alerts || alerts.length < 2) {

    return alerts || [];

  }

  var weight = {};

  weight[QWA.Level.CRITICAL] = 3;
  weight[QWA.Level.WARNING]  = 2;
  weight[QWA.Level.INFO]     = 1;

  alerts.sort(function (a, b) {

    var wa = weight[a.severity] || 0;
    var wb = weight[b.severity] || 0;

    if (wa !== wb) {

      return wb - wa;

    }

    return new Date(b.createdAt) - new Date(a.createdAt);

  });

  return alerts;

};

/* =====================================================================
 * Agrupa alertas por categoria
 * ===================================================================== */

QWA.Alerts.groupByCategory = function (alerts) {

  var groups = {};

  (alerts || []).forEach(function (alert) {

    var category = alert.category || "GENERAL";

    if (!groups[category]) {

      groups[category] = [];

    }

    groups[category].push(alert);

  });

  return groups;

};

/* =====================================================================
 * Resumo dos alertas
 * ===================================================================== */

QWA.Alerts.summary = function (alerts) {

  var summary = {

    total: 0,

    active: 0,

    acknowledged: 0,

    critical: 0,

    warning: 0,

    info: 0

  };

  (alerts || []).forEach(function (alert) {

    summary.total++;

    if (alert.active) summary.active++;

    if (alert.acknowledged) summary.acknowledged++;

    switch (alert.severity) {

      case QWA.Level.CRITICAL:
        summary.critical++;
        break;

      case QWA.Level.WARNING:
        summary.warning++;
        break;

      default:
        summary.info++;
        break;

    }

  });

  return summary;

};
/* =====================================================================
 * Exportação para KPI, Copilot e Reports
 * ===================================================================== */

QWA.Alerts.export = function (alerts) {

  return {

    generatedAt: new Date(),

    summary: this.summary(alerts),

    categories: this.groupByCategory(alerts),

    alerts: this.sort((alerts || []).slice())

  };

};

/* =====================================================================
 * Limpeza de alertas encerrados
 * ===================================================================== */

QWA.Alerts.purge = function (alerts, maxAgeDays) {

  if (!alerts || alerts.length === 0) {

    return [];

  }

  maxAgeDays = maxAgeDays || 30;

  var limit = Date.now() - (maxAgeDays * 24 * 60 * 60 * 1000);

  return alerts.filter(function (alert) {

    if (alert.active) {

      return true;

    }

    if (!alert.updatedAt) {

      return false;

    }

    return new Date(alert.updatedAt).getTime() >= limit;

  });

};

/* =====================================================================
 * Histórico
 * ===================================================================== */

QWA.Alerts.appendHistory = function (alert) {

  if (!alert) {

    return;

  }

  this.history.push(alert);

};

/* =====================================================================
 * Obtém histórico
 * ===================================================================== */

QWA.Alerts.getHistory = function () {

  return this.history || [];

};

/* =====================================================================
 * Limpa histórico
 * ===================================================================== */

QWA.Alerts.clearHistory = function () {

  this.history = [];

};

/* =====================================================================
 * Fim do módulo
 * ===================================================================== */