(function () {
  const RA_INFO = {
    RA1: {
      peso: 15,
      titulo:
        "RA1. Prepara el entorno de desarrollo y los servidores de aplicaciones Web instalando e integrando las funcionalidades necesarias.",
    },
    RA2: {
      peso: 15,
      titulo:
        "RA2. Implanta gestores de contenidos seleccionándolos y estableciendo la configuración de sus parámetros.",
    },
    RA3: {
      peso: 15,
      titulo:
        "RA3. Administra gestores de contenidos adaptándolos a los requerimientos y garantizando la integridad de la información.",
    },
    RA4: {
      peso: 10,
      titulo:
        "RA4. Gestiona aplicaciones de ofimática Web integrando funcionalidades y asegurando el acceso a la información.",
    },
    RA5: {
      peso: 15,
      titulo:
        "RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.",
    },
    RA6: {
      peso: 15,
      titulo:
        "RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.",
    },
    RA7: {
      peso: 15,
      titulo:
        "RA7. Realiza modificaciones en gestores de contenidos adaptando su apariencia y funcionalidades.",
    },
  };

  function formatPercent(value) {
    return (
      value.toLocaleString("es-ES", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) + " %"
    );
  }

  function initCriteriaFilter() {
    const widget = document.querySelector("[data-ce-filter-widget]");
    if (!widget || widget.dataset.initialized === "true") return;
    widget.dataset.initialized = "true";

    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaSumEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalSumEl = widget.querySelector("[data-ce-foot-global]");

    const raHrefMap = {};
    rows.forEach((row) => {
      const ra = row.dataset.ra;
      if (ra && !raHrefMap[ra]) {
        const tag = row.querySelector(".ce-ra-tag");
        if (tag && tag.getAttribute("href")) {
          raHrefMap[ra] = tag.getAttribute("href");
        }
      }
    });

    let activeRa = "ALL";
    let query = "";

    function applyFilter() {
      const normalized = query.trim().toLowerCase();
      let visibleCount = 0;
      let sumRa = 0;
      let sumGlobal = 0;

      rows.forEach((row) => {
        const ra = row.dataset.ra;
        const text = row.textContent.toLowerCase();
        const matchesRa = activeRa === "ALL" || ra === activeRa;
        const matchesQuery = !normalized || text.includes(normalized);
        const visible = matchesRa && matchesQuery;

        row.hidden = !visible;
        if (visible) {
          visibleCount += 1;
          sumRa += parseFloat(row.dataset.pesoRa || "0");
          sumGlobal += parseFloat(row.dataset.pesoGlobal || "0");
        }
      });

      if (emptyRow) {
        emptyRow.hidden = visibleCount > 0;
      }

      if (countEl) {
        countEl.textContent = String(visibleCount);
      }

      const raSumText = activeRa === "ALL" ? "—" : formatPercent(sumRa);
      const globalSumText = formatPercent(sumGlobal);

      if (raSumEl) raSumEl.textContent = raSumText;
      if (globalSumEl) globalSumEl.textContent = globalSumText;
      if (footRaSumEl) footRaSumEl.textContent = raSumText;
      if (footGlobalSumEl) footGlobalSumEl.textContent = globalSumText;

      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          const href =
            raHrefMap[activeRa] ||
            "resultados-aprendizaje/" + activeRa.toLowerCase() + "/";
          banner.hidden = false;
          banner.innerHTML =
            "<strong>" +
            info.titulo +
            "</strong> · Peso en el módulo: <strong>" +
            info.peso +
            " %</strong> · <a href=\"" +
            href +
            "\">Abrir ficha del " +
            activeRa +
            "</a>";
        } else {
          banner.hidden = true;
          banner.textContent = "";
        }
      }
    }

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeRa = pill.dataset.ra || "ALL";
        pills.forEach((p) => {
          const isCurrent = p === pill;
          p.classList.toggle("is-active", isCurrent);
          p.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        query = event.target.value || "";
        applyFilter();
      });
    }

    applyFilter();
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(initCriteriaFilter);
  } else {
    document.addEventListener("DOMContentLoaded", initCriteriaFilter);
  }
})();
