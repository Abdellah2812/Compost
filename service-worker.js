{ id: '(2-7)',  sec: '637.0210(h)',    name: t('shapeTriShort'), formula: 'A_tri = 0.5 × w × h', val: `${fmt(A_tri, 2)} m²`, status: { html: shape === 'triangular' ? t('stSelected') : t('stRef'), c: shape === 'triangular' ? 'badge-emerald' : 'badge-cyan' } },
          { id: '(2-8)',  sec: '637.0210(h)',    name: t('shapeParShort'), formula: 'A_par = (2/3) × w × h', val: `${fmt(A_par, 2)} m²`, status: { html: shape === 'parabolic' ? t('stSelected') : t('stRef'), c: shape === 'parabolic' ? 'badge-emerald' : 'badge-cyan' } },
          { id: '(2-9)',  sec: '637.0210(h)',    name: t('shapeTrapShort'), formula: 'A_trap = ((wb+wt)/2) × h', val: `${fmt(A_trap, 2)} m²`, status: { html: shape === 'trapezoidal' ? t('stSelected') : t('stRef'), c: shape === 'trapezoidal' ? 'badge-emerald' : 'badge-cyan' } },
          { id: '(2-10)', sec: '637.0210(h)',    name: t('eq210Name'), formula: 'Lw = (V_daily × t_active) / Aw', val: `${fmt(L_w, 2)} m (V=${fmt(V_active, 1)} m³)`, status: { html: t('stCalc'), c: 'badge-emerald' } },
          { id: '(2-11)', sec: '637.0210(h)',    name: t('eq211Name'), formula: 'A_pad = [Lw × (w+s)] × (1+f_apron)', val: `${fmt(A_pad, 2)} m²`, status: { html: t('stCalc'), c: 'badge-emerald' } },
          { id: '(2-12)', sec: '637.0210(h)',    name: t('eq212Name'), formula: 'V_cur = V_daily·t_cur·(1-f_shrink)', val: `${fmt(A_curing, 2)} m² (A_tot=${fmt(A_total, 2)})`, status: { html: t('stCalc'), c: 'badge-emerald' } },
          { id: '(2-13)', sec: '637.0210(h)(1)', name: t('eq213Name'), formula: 'Q = (P-0.2S)²/(P+0.8S); V=A×Q', val: `${fmt(V_runoff, 2)} m³ (Q=${fmt(Q_in, 2)} in)`, status: { html: '<span class="ltr">SCS-CN</span>', c: 'badge-emerald' } },
          { id: '(2-14)', sec: '637.0209(h)',    name: t('eq214Name'), formula: '%VS_red = [1-(VS2(1-VS1))/(VS1(1-VS2))]×100', val: `${fmt(vsReduction, 2)} %`, status: stVS },
          { id: '(2-15)', sec: '637.0208*',      name: t('eq215Name'), formula: 'Q_O2 = (k_O2×M_BVS)/(0.232·ρ·η·t)', val: `${fmt(Q_air_O2, 2)} m³/h`, status: { html: Q_gov_avg === Q_air_O2 ? t('stGov') : t('stSec'), c: Q_gov_avg === Q_air_O2 ? 'badge-amber' : 'badge-cyan' } },
          { id: '(2-16)', sec: '637.0208*',      name: t('eq216Name'), formula: 'M_w = (Mw1-Mw2) + 0.56×M_BVS', val: `${fmt(M_w_evap, 1)} kg H₂O`, status: { html: t('stCalc'), c: 'badge-emerald' } },
          { id: '(2-17)', sec: '637.0208*',      name: t('eq217Name'), formula: 'Q_moist = M_w / [ρ·(Wout-Win)·t]', val: `${fmt(Q_air_moisture, 2)} m³/h`, status: { html: Q_gov_avg === Q_air_moisture ? t('stGov') : t('stSec'), c: Q_gov_avg === Q_air_moisture ? 'badge-amber' : 'badge-cyan' } },
          { id: '(2-18)', sec: '637.0208*',      name: t('eq218Name'), formula: 'Q_des = max(Q_O2,Q_m,Q_h)×F_peak', val: `${fmt(Q_design_h, 1)} m³/h (${fmt(Q_design_cfm, 0)} cfm)`, status: { html: `${t('peakWord')} <span class="ltr">&times;${fmt(F_peak, 1)}</span>`, c: 'badge-amber' } },
          { id: '(2-19)', sec: '637.0208*',      name: t('eq219Name'), formula: 'P = (Q_des × ΔP_tot) / (1000 × η)', val: `${fmt(P_blower_kW, 3)} kW (${N_holes} ${t('holesUnit')})`, status: { html: '<span class="ltr">Haug / Rynk</span>', c: 'badge-emerald' } }
        ]);
      }

      function updateHudIndicator(dotId, barId, val, minOpt, maxOpt, maxScale) {
        const dot = $(dotId), bar = $(barId);
        if (!dot || !bar) return;
        bar.style.width = `${Math.min(100, Math.max(0, (val / maxScale) * 100))}%`;
        if (val >= minOpt && val <= maxOpt) { dot.className = 'status-dot'; bar.style.background = 'var(--emerald)'; }
        else if (val >= minOpt * 0.8 && val <= maxOpt * 1.2) { dot.className = 'status-dot amber'; bar.style.background = 'var(--amber)'; }
        else { dot.className = 'status-dot rose'; bar.style.background = 'var(--rose)'; }
      }

      function updateHudDensity(dotId, barId, rho) {
        const dot = $(dotId), bar = $(barId);
        if (!dot || !bar) return;
        bar.style.width = `${Math.min(100, Math.max(0, (rho / 800) * 100))}%`;
        if (rho > 0 && rho < 550) { dot.className = 'status-dot'; bar.style.background = 'var(--emerald)'; }
        else if (rho <= 600) { dot.className = 'status-dot amber'; bar.style.background = 'var(--amber)'; }
        else { dot.className = 'status-dot rose'; bar.style.background = 'var(--rose)'; }
      }

      function updateWindrowSVG(shape, wBase, wTop, hWin, sAisle, A_w, A_pad, A_curing, A_total) {
        const path = $('svgProfilePath'), hLine = $('svgHeightLine'), hText = $('svgHeightText'), wText = $('svgWidthText');
        const peakY = Math.max(24, Math.min(110, 142 - (hWin / Math.max(1.5, wBase)) * 120));
        if (shape === 'triangular') path.setAttribute('d', `M 70 142 L 170 ${peakY} L 270 142 Z`);
        else if (shape === 'trapezoidal') {
          const halfTop = Math.min(90, Math.max(18, (wTop / wBase) * 100));
          path.setAttribute('d', `M 70 142 L ${170 - halfTop} ${peakY} L ${170 + halfTop} ${peakY} L 270 142 Z`);
        } else {
          const ctrlY = Math.max(10, 2 * peakY - 142);
          path.setAttribute('d', `M 70 142 Q 170 ${ctrlY} 270 142 Z`);
        }
        hLine.setAttribute('y1', peakY);
        hText.setAttribute('y', (peakY + 142) / 2 + 4);
        hText.textContent = `h = ${fmt(hWin, 2)}m`;
        wText.textContent = `w = ${fmt(wBase, 2)}m | s = ${fmt(sAisle, 2)}m`;
        $('svgAreaLabel').textContent = `Aw = ${fmt(A_w, 2)} m²`;
        $('svgSummaryLabel').textContent = `${fmt(A_total, 1)} m²`;
        $('svgActiveLabel').textContent = `A_pad: ${fmt(A_pad, 1)} m²`;
        $('svgCuringLabel').textContent = `${fmt(A_curing, 1)} m²`;
        $('svgTotalFootprintText').textContent = `Total = ${fmt(A_total, 2)} m²`;
      }

      function renderAuditTable(rows) {
        const tbody = $('auditTableBody');
        if (!tbody) return;
        tbody.innerHTML = rows.map((r) => `
          <tr>
            <td><span class="eq-id">${r.id}</span></td>
            <td><span class="ltr" style="font-size:0.74rem; color:var(--cyan);">${r.sec}</span></td>
            <td style="font-weight:700;">${escapeHtml(r.name)}</td>
            <td><span class="ltr" style="font-size:0.72rem; color:var(--text-secondary);">${r.formula}</span></td>
            <td><strong class="ltr" style="color:var(--emerald);">${r.val}</strong></td>
            <td><span class="badge ${r.status.c}">${r.status.html}</span></td>
          </tr>
        `).join('');
      }

      // ======================================================================
      // 3. SAVED RECIPES (XSS-SAFE LOCALSTORAGE + COMPARE)
      // ======================================================================
      function loadRecipes() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          return Array.isArray(parsed) ? parsed : [];
        } catch (e) { return []; }
      }

      function saveRecipes(list) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
        updateSavedBadge(list.length);
      }

      function updateSavedBadge(count) {
        const b = $('savedCountBadge');
        if (b) b.textContent = String(count);
      }

      function collectAllInputs() {
        const ids = [
          'presetA','wa','ma','ca','na','rhoa',
          'presetB','wb','mb','cb','nb','rhob',
          'presetC','wc','mc','cc','nc','rhoc',
          'targetM','targetCN','vDaily','windrowShape','wBase','wTop','hWindrow',
          'sAisle','fApron','tActive','tCuring','fShrink','hCuring',
          'cnValue','rainUnit','precipP','vs1Stability','vs2Stability',
          'wBatch','m1Batch','m2Batch','vsBatch','bvsFrac','tAeration',
          'wIn','wOut','hIn','hOut','kO2','etaO2','hVs','fLoss','fPeak','rhoAir',
          'dOrifice','cdOrifice','dpOrifice','dpTotal','etaBlower'
        ];
        const data = { useC: $('toggleMatC').checked, autoSync };
        ids.forEach((id) => { if ($(id)) data[id] = $(id).value; });
        return data;
      }

      function restoreInputs(data) {
        if (!data) return;
        setAutoSyncState(typeof data.autoSync === 'boolean' ? data.autoSync : true);
        $('toggleMatC').checked = !!data.useC;
        $('cardMatC').style.display = data.useC ? 'block' : 'none';
        Object.entries(data).forEach(([k, v]) => {
          if (k !== 'useC' && k !== 'autoSync' && $(k)) $(k).value = v;
        });
        $('rainUnitBadge').textContent = $('rainUnit').value;
        recalculateAll();
      }

      function renderRecipesModal() {
        const list = loadRecipes();
        updateSavedBadge(list.length);
        const container = $('savedRecipesList');
        if (!list.length) {
          container.innerHTML = `<p style="font-size:0.82rem; color:var(--text-muted); text-align:center; padding:1rem 0;">${escapeHtml(t('noRecipes'))}</p>`;
          $('comparePanel').style.display = 'none';
          return;
        }

        container.innerHTML = list.map((rec) => {
          const isCmp = compareSelection.includes(rec.id);
          const safeName = escapeHtml(rec.name || 'Recipe');
          const safeDate = escapeHtml(rec.date || '');
          const safeId = escapeHtml(rec.id || '');
          return `
            <div class="recipe-item">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                <div>
                  <strong style="font-size:0.86rem;">${safeName}</strong>
                  <div style="font-size:0.72rem; color:var(--text-muted);"><span class="ltr">${safeDate}</span></div>
                </div>
                <span class="badge badge-emerald ltr">${fmt(rec.summary.M_pct, 1)}% | ${fmt(rec.summary.CN_mix, 1)}:1</span>
              </div>
              <div style="font-size:0.75rem; color:var(--text-secondary);">
                <span class="ltr">V = ${fmt(rec.summary.V_mix, 2)} m³</span> • <span class="ltr">A = ${fmt(rec.summary.A_total, 1)} m²</span> • <span class="ltr">Q = ${fmt(rec.summary.Q_design_h, 1)} m³/h</span>
              </div>
              <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-sm btn-cyan" data-load-rec="${safeId}">${escapeHtml(t('btnLoad'))}</button>
                <button type="button" class="btn btn-sm ${isCmp ? 'btn-amber' : ''}" data-cmp-rec="${safeId}">${escapeHtml(isCmp ? t('btnCompared') : t('btnCompare'))}</button>
                <button type="button" class="btn btn-sm btn-rose" data-del-rec="${safeId}">${escapeHtml(t('btnDelete'))}</button>
              </div>
            </div>
          `;
        }).join('');

        container.querySelectorAll('[data-load-rec]').forEach((b) => {
          b.addEventListener('click', () => {
            const rec = loadRecipes().find((r) => r.id === b.dataset.loadRec);
            if (rec) { restoreInputs(rec.inputs); closeModal('modalRecipes'); }
          });
        });
        container.querySelectorAll('[data-del-rec]').forEach((b) => {
          b.addEventListener('click', () => {
            const updated = loadRecipes().filter((r) => r.id !== b.dataset.delRec);
            compareSelection = compareSelection.filter((id) => id !== b.dataset.delRec);
            saveRecipes(updated); renderRecipesModal();
          });
        });
        container.querySelectorAll('[data-cmp-rec]').forEach((b) => {
          b.addEventListener('click', () => {
            const id = b.dataset.cmpRec;
            if (compareSelection.includes(id)) compareSelection = compareSelection.filter((x) => x !== id);
            else { if (compareSelection.length >= 2) compareSelection.shift(); compareSelection.push(id); }
            renderRecipesModal();
          });
        });

        if (compareSelection.length === 2) {
          const r1 = list.find((r) => r.id === compareSelection[0]);
          const r2 = list.find((r) => r.id === compareSelection[1]);
          if (r1 && r2) {
            $('comparePanel').style.display = 'block';
            $('cmpTitle1').textContent = r1.name;
            $('cmpTitle2').textContent = r2.name;
            $('cmpBody').innerHTML = `
              <tr><td>${escapeHtml(t('lblMoisture'))} (M)</td><td class="ltr">${fmt(r1.summary.M_pct, 1)}%</td><td class="ltr">${fmt(r2.summary.M_pct, 1)}%</td></tr>
              <tr><td>C:N</td><td class="ltr">${fmt(r1.summary.CN_mix, 1)}:1</td><td class="ltr">${fmt(r2.summary.CN_mix, 1)}:1</td></tr>
              <tr><td>${escapeHtml(t('lblDensity'))}</td><td class="ltr">${fmt(r1.summary.rho_mix, 1)} kg/m³</td><td class="ltr">${fmt(r2.summary.rho_mix, 1)} kg/m³</td></tr>
              <tr><td>V_mix</td><td class="ltr">${fmt(r1.summary.V_mix, 2)} m³</td><td class="ltr">${fmt(r2.summary.V_mix, 2)} m³</td></tr>
              <tr><td>${escapeHtml(t('lblATotal'))}</td><td class="ltr">${fmt(r1.summary.A_total, 1)} m²</td><td class="ltr">${fmt(r2.summary.A_total, 1)} m²</td></tr>
              <tr><td>Q_design</td><td class="ltr">${fmt(r1.summary.Q_design_h, 1)} m³/h</td><td class="ltr">${fmt(r2.summary.Q_design_h, 1)} m³/h</td></tr>
            `;
          }
        } else {
          $('comparePanel').style.display = 'none';
        }
      }

      $('btnConfirmSaveRecipe').addEventListener('click', () => {
        const name = ($('recipeNameInput').value || '').trim() || `Batch (${new Date().toLocaleDateString(I18N[currentLang].locale)})`;
        const list = loadRecipes();
        list.unshift({
          id: 'rec_' + Date.now(),
          name,
          date: new Date().toISOString().slice(0, 10),
          inputs: collectAllInputs(),
          summary: { ...latestSnapshot }
        });
        saveRecipes(list);
        $('recipeNameInput').value = '';
        renderRecipesModal();
        showToast(t('toastSaved'));
      });

      // ======================================================================
      // 4. MULTILINGUAL WHATSAPP SHARE, A4 PRINT REPORT & BOOK ORDER
      // ======================================================================
      function buildWhatsAppText() {
        const s = latestSnapshot;
        const nameA = fsName(s.matAKey), nameB = fsName(s.matBKey);
        const matCLine = s.matCKey ? `\n• C (${fsName(s.matCKey)}): ${fmt(s.wc, 0)} kg` : '';
        return [
          t('waHead'),
          '━━━━━━━━━━━━━━━━━━',
          `• A (${nameA}): ${fmt(s.wa, 0)} kg`,
          `• B (${nameB}): ${fmt(s.wb, 0)} kg` + matCLine,
          `💧 M: ${fmt(s.M_pct, 1)}% | ⚖️ C:N: ${fmt(s.CN_mix, 1)}:1`,
          `📦 ρ: ${fmt(s.rho_mix, 1)} kg/m³ | V: ${fmt(s.V_mix, 2)} m³`,
          '━━━━━━━━━━━━━━━━━━',
          `📐 Lw: ${fmt(s.L_w, 2)} m | A_total: ${fmt(s.A_total, 2)} m²`,
          `🌧️ V_runoff: ${fmt(s.V_runoff, 2)} m³ | VS_red: ${fmt(s.vsReduction, 2)}%`,
          `💨 Q_design: ${fmt(s.Q_design_h, 1)} m³/h | P: ${fmt(s.P_blower_kW, 3)} kW (${s.N_holes} ${t('holesUnit')})`,
          '━━━━━━━━━━━━━━━━━━',
          t('waFoot')
        ].join('\n');
      }

      function copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        } else fallbackCopy(text);
      }
      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
      }

      function shareWhatsApp() {
        const text = buildWhatsAppText();
        copyToClipboard(text);
        try { window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer'); } catch (e) {}
        showToast(t('toastShare'));
      }
      $('btnShareWhatsApp').addEventListener('click', shareWhatsApp);
      $('btnShareWhatsApp2').addEventListener('click', shareWhatsApp);

      function buildPrintSummary() {
        const s = latestSnapshot;
        const grid = $('printSummaryGrid');
        if (!grid || !s.matAKey) return;
        const matCHtml = s.matCKey ? `<div>• <strong>C (${escapeHtml(fsName(s.matCKey))}):</strong> <span class="ltr">${fmt(s.wc, 0)} kg</span></div>` : '';
        grid.innerHTML = `
          <div class="print-summary-box">
            <h4>${escapeHtml(t('printBox1'))}</h4>
            <div>• <strong>A (${escapeHtml(fsName(s.matAKey))}):</strong> <span class="ltr">${fmt(s.wa, 0)} kg</span></div>
            <div>• <strong>B (${escapeHtml(fsName(s.matBKey))}):</strong> <span class="ltr">${fmt(s.wb, 0)} kg</span></div>
            ${matCHtml}
            <div>• <strong>${escapeHtml(t('totalWeightLbl'))}</strong> <span class="ltr">${fmt(s.wTotal, 0)} kg</span> | <strong>V:</strong> <span class="ltr">${fmt(s.V_mix, 2)} m³</span></div>
            <div>• <strong>M:</strong> <span class="ltr">${fmt(s.M_pct, 1)}%</span> | <strong>C:N:</strong> <span class="ltr">${fmt(s.CN_mix, 1)}:1</span> | <strong>ρ:</strong> <span class="ltr">${fmt(s.rho_mix, 1)} kg/m³</span></div>
          </div>
          <div class="print-summary-box">
            <h4>${escapeHtml(t('printBox2'))}</h4>
            <div>• <strong>${escapeHtml(s.shapeLabel)}:</strong> <span class="ltr">${fmt(s.wBase, 1)}m × ${fmt(s.hWin, 1)}m</span> | <strong>Lw:</strong> <span class="ltr">${fmt(s.L_w, 2)} m</span></div>
            <div>• <strong>A_pad:</strong> <span class="ltr">${fmt(s.A_pad, 2)} m²</span> | <strong>A_cur:</strong> <span class="ltr">${fmt(s.A_curing, 2)} m²</span> | <strong>A_total:</strong> <span class="ltr">${fmt(s.A_total, 2)} m²</span></div>
            <div>• <strong>V_runoff:</strong> <span class="ltr">${fmt(s.V_runoff, 2)} m³</span> | <strong>VS_red:</strong> <span class="ltr">${fmt(s.vsReduction, 2)}%</span></div>
            <div>• <strong>Q_design:</strong> <span class="ltr">${fmt(s.Q_design_h, 1)} m³/h</span> | <strong>Blower:</strong> <span class="ltr">${fmt(s.P_blower_kW, 3)} kW (${s.N_holes})</span></div>
          </div>
        `;
      }

      function triggerPrint() {
        if ($('printTitle')) $('printTitle').textContent = t('printTitle');
        if ($('printDate')) $('printDate').textContent = new Date().toISOString().slice(0, 10);
        buildPrintSummary();
        window.print();
      }
      $('btnPrintReport').addEventListener('click', triggerPrint);
      $('btnPrintReport2').addEventListener('click', triggerPrint);

      function openModal(id) { $(id).classList.add('open'); }
      function closeModal(id) { $(id).classList.remove('open'); }

      $('btnOpenRecipes').addEventListener('click', () => { renderRecipesModal(); openModal('modalRecipes'); });
      $('btnQuickSave').addEventListener('click', () => { renderRecipesModal(); openModal('modalRecipes'); $('recipeNameInput').focus(); });
      $('btnOpenGuide').addEventListener('click', () => openModal('modalGuide'));

      $('btnOrderBook').addEventListener('click', () => {
        const msg = encodeURIComponent(t('bookWAMsg'));
        const targetUrl = BOOK_STORE_URL.trim()
          ? BOOK_STORE_URL.trim()
          : `https://wa.me/${WHATSAPP_SELLER_PHONE.replace(/[^\d]/g, '')}?text=${msg}`;
        try { window.open(targetUrl, '_blank', 'noopener,noreferrer'); } catch (e) {}
      });

      document.querySelectorAll('[data-close]').forEach((btn) => {
        btn.addEventListener('click', () => closeModal(btn.dataset.close));
      });
      document.querySelectorAll('.modal-backdrop').forEach((bg) => {
        bg.addEventListener('click', (e) => { if (e.target === bg) bg.classList.remove('open'); });
      });

      document.querySelectorAll('input[type="number"], select').forEach((el) => {
        if (el.id !== 'vsHelperInput' && el.id !== 'presetA' && el.id !== 'presetB' && el.id !== 'presetC' && el.id !== 'rainUnit') {
          el.addEventListener('input', recalculateAll);
          el.addEventListener('change', recalculateAll);
        }
      });

      // Initial Boot
      updateSavedBadge(loadRecipes().length);
      updateVsHelper();
      applyLanguage(detectInitialLang());
    })();
  </script>
</body>
</html>
