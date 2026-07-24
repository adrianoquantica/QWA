/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * Arquivo.....: 50_KPI.js
 * Versão......: 2.0.0
 * Descrição...: Indicadores (KPIs) do sistema
 * =====================================================================
 */

QWA.KPI = {};

/* =====================================================================
 * Processamento Principal
 * ===================================================================== */

QWA.KPI.process = function(result) {

  return {

    generatedAt: new Date(),

    device: this.device(result),

    communication: this.communication(result),

    telemetry: this.telemetry(result),

    alerts: this.alerts(result),

    health: this.health(result),

    score: this.score(result)

  };

};

/* =====================================================================
 * Dados do Equipamento
 * ===================================================================== */

QWA.KPI.device = function(result){

  return {

    id: result.device.id || "",

    name: result.device.name || "",

    client: result.device.client || "",

    system: result.systemType || "GENERIC",

    status: result.status

  };

};

/* =====================================================================
 * Comunicação
 * ===================================================================== */

QWA.KPI.communication = function(result){

  var c = result.calculations.communication;

  if(!c){

    return null;

  }

  return {

    lastCommunicationMinutes: c.minutes,

    lastCommunicationHours: c.hours,

    online: result.status !== "OFFLINE"

  };

};

/* =====================================================================
 * Telemetria
 * ===================================================================== */

QWA.KPI.telemetry = function(result){

  var t = result.telemetry || {};

  return {

    battery: t.battery,

    rssi: t.rssi,

    ph: t.ph,

    orp: t.orp,

    conductivity: t.cond,

    temperature: t.temp,

    turbidity: t.turb,

    pressure: t.pressure,

    flow: t.flow,

    level: t.level,

    consumption: t.consumption

  };

};
/* =====================================================================
 * Alertas
 * ===================================================================== */

QWA.KPI.alerts = function(result){

  var summary = QWA.Alerts.summary(result.alerts);

  return {

    total: summary.total,

    active: summary.active,

    critical: summary.critical,

    warning: summary.warning,

    info: summary.info

  };

};

/* =====================================================================
 * Saúde Geral do Equipamento
 * ===================================================================== */

QWA.KPI.health = function(result){

  var score = this.score(result).value;

  return {

    score: score,

    classification:
      score >= 90 ? "EXCELLENT" :
      score >= 75 ? "GOOD" :
      score >= 50 ? "ATTENTION" :
      "CRITICAL"

  };

};

/* =====================================================================
 * Score Geral
 * ===================================================================== */

QWA.KPI.score = function(result){

  var score = 100;

  /* ---------------- Comunicação ---------------- */

  var comm = result.calculations.communication;

  if (comm) {

    if (comm.hours >= 24) {

      score -= 40;

    } else if (comm.hours >= 12) {

      score -= 20;

    }

  }

  /* ---------------- Bateria ---------------- */

  var battery = result.calculations.battery;

  if (battery) {

    if (battery.critical) {

      score -= 25;

    } else if (battery.low) {

      score -= 10;

    }

  }

  /* ---------------- Sinal ---------------- */

  var signal = result.calculations.signal;

  if (signal && signal.weak) {

    score -= 10;

  }

  /* ---------------- Alertas ---------------- */

  result.alerts.forEach(function(alert){

    switch(alert.severity){

      case QWA.Level.CRITICAL:
        score -= 15;
        break;

      case QWA.Level.WARNING:
        score -= 5;
        break;

    }

  });

  score = Math.max(0, Math.min(100, score));

  return {

    value: score,

    status:
      score >= 90 ? "EXCELLENT" :
      score >= 75 ? "GOOD" :
      score >= 50 ? "ATTENTION" :
      "CRITICAL"

  };

};
/* =====================================================================
 * Exportação
 * ===================================================================== */

QWA.KPI.export = function(result){

  return {

    generatedAt: new Date(),

    device: this.device(result),

    communication: this.communication(result),

    telemetry: this.telemetry(result),

    alerts: this.alerts(result),

    health: this.health(result),

    score: this.score(result),

    calculations: result.calculations || {},

    recommendations: result.recommendations || []

  };

};

/* =====================================================================
 * Dashboard
 * ===================================================================== */

QWA.KPI.dashboard = function(results){

  results = results || [];

  var dashboard = {

    generatedAt: new Date(),

    totalDevices: results.length,

    online: 0,

    warning: 0,

    critical: 0,

    averageScore: 0,

    alerts: {

      total: 0,

      critical: 0,

      warning: 0

    }

  };

  var scoreSum = 0;

  results.forEach(function(result){

    var score = QWA.KPI.score(result).value;

    scoreSum += score;

    switch(result.status){

      case "ONLINE":
        dashboard.online++;
        break;

      case "WARNING":
        dashboard.warning++;
        break;

      case "CRITICAL":
        dashboard.critical++;
        break;

    }

    (result.alerts || []).forEach(function(alert){

      dashboard.alerts.total++;

      if(alert.severity === QWA.Level.CRITICAL){

        dashboard.alerts.critical++;

      } else if(alert.severity === QWA.Level.WARNING){

        dashboard.alerts.warning++;

      }

    });

  });

  dashboard.averageScore = results.length
    ? Number((scoreSum / results.length).toFixed(1))
    : 100;

  return dashboard;

};

/* =====================================================================
 * Fim do módulo
 * ===================================================================== */