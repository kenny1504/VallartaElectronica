(function () {
    "use strict";

    function convertirFechaComparable(valor) {
        var partes = String(valor || "").split("-");
        if (partes.length !== 2) {
            return null;
        }

        var mes = Number(partes[0]);
        var dia = Number(partes[1]);
        if (!Number.isInteger(mes) || !Number.isInteger(dia) || mes < 1 || mes > 12 || dia < 1 || dia > 31) {
            return null;
        }

        return mes * 100 + dia;
    }

    function estaEnRango(fechaComparable, inicio, fin) {
        if (inicio <= fin) {
            return fechaComparable >= inicio && fechaComparable <= fin;
        }

        return fechaComparable >= inicio || fechaComparable <= fin;
    }

    function obtenerActual() {
        var elementoConfiguracion = document.getElementById("configuracion-animaciones-temporada");
        if (!elementoConfiguracion) {
            return null;
        }

        var animaciones;
        try {
            animaciones = JSON.parse(elementoConfiguracion.textContent || "[]");
        } catch (error) {
            return null;
        }

        if (!Array.isArray(animaciones)) {
            return null;
        }

        var fechaActual = new Date();
        var fechaComparable = (fechaActual.getMonth() + 1) * 100 + fechaActual.getDate();

        for (var indice = 0; indice < animaciones.length; indice += 1) {
            var animacion = animaciones[indice];
            var inicio = convertirFechaComparable(animacion.inicio);
            var fin = convertirFechaComparable(animacion.fin);
            if (inicio !== null && fin !== null && estaEnRango(fechaComparable, inicio, fin)) {
                return animacion;
            }
        }

        return null;
    }

    function programarRevisionDiaria(callback) {
        if (typeof callback !== "function") {
            return null;
        }

        var ahora = new Date();
        var proximaRevision = new Date(
            ahora.getFullYear(),
            ahora.getMonth(),
            ahora.getDate() + 1,
            0,
            0,
            2
        );

        return window.setTimeout(function () {
            callback();
            programarRevisionDiaria(callback);
        }, Math.max(proximaRevision.getTime() - ahora.getTime(), 1000));
    }

    window.AnimacionesTemporada = Object.freeze({
        obtenerActual: obtenerActual,
        programarRevisionDiaria: programarRevisionDiaria
    });
})();
