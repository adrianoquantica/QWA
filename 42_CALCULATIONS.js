/**
 * =====================================================================
 * QWA - Quântica Water Analytics com IA
 * Arquivo.....: 42_CALCULATIONS.js
 * Versão......: 1.0.0
 * Descrição...: Cálculos derivados da telemetria
 * =====================================================================
 */

QWA.Calculations = {};

/* =====================================================================
 * Processamento Principal
 * ===================================================================== */

QWA.Calculations.process = function (device) {

  var telemetry = device.telemetry || {};

  return {

    timestamp: new Date(),

    communication: this.communication(device),

    battery: this.battery(device),

    signal: this.signal(device),

    consumption: this.consumption(device),

    trend: this.trend(device),

    stability: this.stability(device),

    variation: this.variation(device),

    quality: this.quality(device),

    statistics: this.statistics(device)

  };

};

/* =====================================================================
 * Tempo desde a última comunicação
 * ===================================================================== */

QWA.Calculations.communication = function (device) {

  if (!device.telemetry || !device.telemetry.ts) {

    return {

      seconds: null,

      minutes: null,

      hours: null

    };

  }

  var now = Date.now();

  var last = new Date(device.telemetry.ts).getTime();

  var diff = Math.max(0, now - last);

  return {

    seconds: Math.round(diff / 1000),

    minutes: Math.round(diff / 60000),

    hours: Number((diff / 3600000).toFixed(2))

  };

};

/* =====================================================================
 * Indicadores da bateria
 * ===================================================================== */

QWA.Calculations.battery = function (device) {

  var value = Number(device.telemetry.battery);

  if (isNaN(value)) {

    return null;

  }

  return {

    value: value,

    low: value <= QWA.Config.rules.batteryLow,

    critical: value <= QWA.Config.rules.batteryCritical

  };

};

/* =====================================================================
 * Indicadores do sinal
 * ===================================================================== */

QWA.Calculations.signal = function (device) {

  var value = Number(device.telemetry.rssi);

  if (isNaN(value)) {

    return null;

  }

  return {

    value: value,

    weak: value < QWA.Config.rules.rssiMin

  };

};

/* =====================================================================
 * Consumo
 * ===================================================================== */

QWA.Calculations.consumption = function (device) {

  var value = Number(device.telemetry.consumption);

  if (isNaN(value)) {

    return null;

  }

  return {

    current: value

  };

};
/* =====================================================================
 * Tendência
 * ===================================================================== */

QWA.Calculations.trend = function (device) {

  var h = device.history || [];

  if (h.length < 2) {

    return {

      direction: "UNKNOWN",

      delta: 0

    };

  }

  var first = Number(h[0].value);
  var last  = Number(h[h.length - 1].value);

  if (isNaN(first) || isNaN(last)) {

    return {

      direction: "UNKNOWN",

      delta: 0

    };

  }

  var delta = last - first;

  return {

    delta: Number(delta.toFixed(2)),

    direction:
      delta > 0 ? "UP" :
      delta < 0 ? "DOWN" :
      "STABLE"

  };

};

/* =====================================================================
 * Variação da última leitura
 * ===================================================================== */

QWA.Calculations.variation = function (device) {

  var h = device.history || [];

  if (h.length < 2) {

    return null;

  }

  var previous = Number(h[h.length - 2].value);
  var current  = Number(h[h.length - 1].value);

  if (isNaN(previous) || isNaN(current)) {

    return null;

  }

  return {

    absolute: Number((current - previous).toFixed(2)),

    percent: previous === 0
      ? null
      : Number((((current - previous) / previous) * 100).toFixed(2))

  };

};

/* =====================================================================
 * Estabilidade das leituras
 * ===================================================================== */

QWA.Calculations.stability = function (device) {

  var h = device.history || [];

  if (h.length < 5) {

    return {

      stable: true,

      deviation: 0

    };

  }

  var values = [];

  h.forEach(function(item){

    var v = Number(item.value);

    if (!isNaN(v)) {

      values.push(v);

    }

  });

  if (values.length < 5) {

    return {

      stable: true,

      deviation: 0

    };

  }

  var avg = values.reduce(function(a,b){

    return a+b;

  },0) / values.length;

  var variance = 0;

  values.forEach(function(v){

    variance += Math.pow(v-avg,2);

  });

  variance /= values.length;

  var deviation = Math.sqrt(variance);

  return {

    average: Number(avg.toFixed(2)),

    deviation: Number(deviation.toFixed(2)),

    stable: deviation < QWA.Config.rules.maxDeviation

  };

};
/* =====================================================================
 * Qualidade da Telemetria
 * ===================================================================== */

QWA.Calculations.quality = function (device) {

  var telemetry = device.telemetry || {};

  var total = 0;
  var valid = 0;

  Object.keys(telemetry).forEach(function (key) {

    if (key === "ts") return;

    total++;

    var value = telemetry[key];

    if (
      value !== null &&
      value !== undefined &&
      value !== "" &&
      !(typeof value === "number" && isNaN(value))
    ) {
      valid++;
    }

  });

  if (total === 0) {

    return {

      score: 0,

      valid: 0,

      total: 0

    };

  }

  return {

    score: Number(((valid / total) * 100).toFixed(1)),

    valid: valid,

    total: total

  };

};

/* =====================================================================
 * Estatísticas da Série Histórica
 * ===================================================================== */

QWA.Calculations.statistics = function (device) {

  var history = device.history || [];

  if (history.length === 0) {

    return null;

  }

  var values = [];

  history.forEach(function (item) {

    var value = Number(item.value);

    if (!isNaN(value)) {

      values.push(value);

    }

  });

  if (values.length === 0) {

    return null;

  }

  var min = Math.min.apply(null, values);
  var max = Math.max.apply(null, values);

  var sum = values.reduce(function (a, b) {

    return a + b;

  }, 0);

  var avg = sum / values.length;

  return {

    samples: values.length,

    minimum: Number(min.toFixed(2)),

    maximum: Number(max.toFixed(2)),

    average: Number(avg.toFixed(2))

  };

};

/* =====================================================================
 * Fim do módulo
 * ===================================================================== */