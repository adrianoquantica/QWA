/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * Arquivo.....: 60_COPILOT.js
 * Versão......: 2.0.0
 * Descrição...: Inteligência e interpretação técnica
 * =====================================================================
 */

QWA.Copilot = {};

/* =====================================================================
 * Processamento Principal
 * ===================================================================== */

QWA.Copilot.process = function(result){

  return {

    generatedAt: new Date(),

    overview: this.overview(result),

    diagnosis: this.diagnosis(result),

    priorities: this.priorities(result),

    recommendations: this.recommendations(result),

    nextActions: this.nextActions(result)

  };

};

/* =====================================================================
 * Resumo Executivo
 * ===================================================================== */

QWA.Copilot.overview = function(result){

  var txt = [];

  txt.push("Equipamento: " + (result.device.name || "-"));

  txt.push("Status: " + result.status);

  txt.push("Alertas ativos: " + result.alerts.length);

  txt.push("Score operacional: " + QWA.KPI.score(result).value);

  return txt.join("\n");

};

/* =====================================================================
 * Diagnóstico Técnico
 * ===================================================================== */

QWA.Copilot.diagnosis = function(result){

  var diagnosis = [];

  if(result.alerts.length===0){

    diagnosis.push({

      level:"INFO",

      message:"Nenhuma anomalia detectada."

    });

    return diagnosis;

  }

  result.alerts.forEach(function(alert){

    diagnosis.push({

      level:alert.severity,

      code:alert.code,

      title:alert.title,

      message:alert.message || ""

    });

  });

  return diagnosis;

};
/* =====================================================================
 * Priorização
 * ===================================================================== */

QWA.Copilot.priorities = function(result){

  var priorities = [];

  (result.alerts || []).forEach(function(alert){

    priorities.push({

      severity: alert.severity,

      category: alert.category,

      title: alert.title,

      priority:
        alert.severity === QWA.Level.CRITICAL ? 1 :
        alert.severity === QWA.Level.WARNING  ? 2 :
        3

    });

  });

  priorities.sort(function(a,b){

    return a.priority - b.priority;

  });

  return priorities;

};

/* =====================================================================
 * Recomendações
 * ===================================================================== */

QWA.Copilot.recommendations = function(result){

  var recommendations = [];

  (result.recommendations || []).forEach(function(item){

    if(recommendations.indexOf(item) < 0){

      recommendations.push(item);

    }

  });

  if(recommendations.length === 0){

    recommendations.push(
      "Nenhuma intervenção recomendada no momento."
    );

  }

  return recommendations;

};

/* =====================================================================
 * Próximas Ações
 * ===================================================================== */

QWA.Copilot.nextActions = function(result){

  var actions = [];

  (result.alerts || []).forEach(function(alert){

    switch(alert.code){

      case "OFFLINE":

        actions.push({

          order:1,

          action:"Verificar alimentação elétrica e comunicação do equipamento."

        });

        break;

      case "RSSI_LOW":

        actions.push({

          order:2,

          action:"Inspecionar antena e qualidade do sinal."

        });

        break;

      case "PH_LOW":

      case "PH_HIGH":

        actions.push({

          order:3,

          action:"Conferir sensor de pH e sistema de dosagem."

        });

        break;

      case "COND_HIGH":

      case "COND_LOW":

        actions.push({

          order:4,

          action:"Avaliar condutividade e parâmetros operacionais."

        });

        break;

      case "FLOW_LOW":

        actions.push({

          order:5,

          action:"Verificar bomba, válvulas e obstruções."

        });

        break;

      case "PRESS_LOW":

      case "PRESS_HIGH":

        actions.push({

          order:6,

          action:"Inspecionar pressão do sistema."

        });

        break;

    }

  });

  if(actions.length === 0){

    actions.push({

      order:99,

      action:"Continuar monitoramento."

    });

  }

  return actions.sort(function(a,b){

    return a.order-b.order;

  });

};
/* =====================================================================
 * Exportação
 * ===================================================================== */

QWA.Copilot.export = function(result){

  return {

    generatedAt: new Date(),

    overview: this.overview(result),

    diagnosis: this.diagnosis(result),

    priorities: this.priorities(result),

    recommendations: this.recommendations(result),

    nextActions: this.nextActions(result),

    score: QWA.KPI.score(result),

    health: QWA.KPI.health(result),

    alerts: QWA.Alerts.summary(result.alerts)

  };

};

/* =====================================================================
 * Texto para Relatórios
 * ===================================================================== */

QWA.Copilot.toText = function(result){

  var report = this.export(result);

  var text = [];

  text.push("===== QWA COPILOT =====");
  text.push("");
  text.push(report.overview);
  text.push("");

  text.push("DIAGNÓSTICO");

  report.diagnosis.forEach(function(item){

    text.push(
      "- [" + item.level + "] " +
      item.title +
      (item.message ? " - " + item.message : "")
    );

  });

  text.push("");
  text.push("RECOMENDAÇÕES");

  report.recommendations.forEach(function(item){

    text.push("- " + item);

  });

  text.push("");
  text.push("PRÓXIMAS AÇÕES");

  report.nextActions.forEach(function(item){

    text.push(
      item.order + ". " + item.action
    );

  });

  return text.join("\n");

};

/* =====================================================================
 * Fim do módulo
 * ===================================================================== */