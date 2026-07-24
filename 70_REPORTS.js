/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * Arquivo.....: 70_REPORTS.gs
 * Versão......: 2.0.0
 * Descrição...: Geração de relatórios
 * =====================================================================
 */

QWA.Reports = {};

/* =====================================================================
 * Processamento Principal
 * ===================================================================== */

QWA.Reports.process = function(result){

  return {

    generatedAt: new Date(),

    executive: this.executive(result),

    operational: this.operational(result),

    technical: this.technical(result),

    dashboard: this.dashboard(result)

  };

};

/* =====================================================================
 * Resumo Executivo
 * ===================================================================== */

QWA.Reports.executive = function(result){

  return {

    client: result.device.client || "",

    equipment: result.device.name || "",

    system: result.systemType || "",

    status: result.status,

    score: QWA.KPI.score(result).value,

    alerts: result.alerts.length,

    generatedAt: new Date()

  };

};

/* =====================================================================
 * Dashboard
 * ===================================================================== */

QWA.Reports.dashboard = function(result){

  return {

    health: QWA.KPI.health(result),

    score: QWA.KPI.score(result),

    communication: result.calculations.communication,

    telemetry: result.telemetry,

    alerts: QWA.Alerts.summary(result.alerts)

  };

};

/* =====================================================================
 * Relatório Operacional
 * ===================================================================== */

QWA.Reports.operational = function(result){

  return {

    calculations: result.calculations,

    kpi: QWA.KPI.export(result),

    recommendations: result.recommendations

  };

};
/* =====================================================================
 * Relatório Técnico
 * ===================================================================== */

QWA.Reports.technical = function(result){

  return {

    overview: QWA.Copilot.overview(result),

    diagnosis: QWA.Copilot.diagnosis(result),

    priorities: QWA.Copilot.priorities(result),

    recommendations: QWA.Copilot.recommendations(result),

    nextActions: QWA.Copilot.nextActions(result)

  };

};

/* =====================================================================
 * Exportação Estruturada
 * ===================================================================== */

QWA.Reports.export = function(result){

  return {

    reportVersion: "2.0.0",

    generatedAt: new Date(),

    executive: this.executive(result),

    dashboard: this.dashboard(result),

    operational: this.operational(result),

    technical: this.technical(result)

  };

};

/* =====================================================================
 * Relatório em Texto
 * ===================================================================== */

QWA.Reports.toText = function(result){

  var report = this.export(result);

  var txt = [];

  txt.push("================================================");

  txt.push("QWA - QUÂNTICA WATER ANALYTICS");

  txt.push("================================================");

  txt.push("");

  txt.push("CLIENTE........: " + report.executive.client);

  txt.push("EQUIPAMENTO....: " + report.executive.equipment);

  txt.push("SISTEMA........: " + report.executive.system);

  txt.push("STATUS.........: " + report.executive.status);

  txt.push("SCORE..........: " + report.executive.score);

  txt.push("ALERTAS........: " + report.executive.alerts);

  txt.push("");

  txt.push("===== DIAGNÓSTICO =====");

  report.technical.diagnosis.forEach(function(item){

    txt.push(

      "- [" + item.level + "] " +

      item.title +

      (item.message ? " - " + item.message : "")

    );

  });

  txt.push("");

  txt.push("===== RECOMENDAÇÕES =====");

  report.technical.recommendations.forEach(function(item){

    txt.push("- " + item);

  });

  txt.push("");

  txt.push("===== PRÓXIMAS AÇÕES =====");

  report.technical.nextActions.forEach(function(item){

    txt.push(item.order + ". " + item.action);

  });

  return txt.join("\n");

};

/* =====================================================================
 * Fim do módulo
 * ===================================================================== */