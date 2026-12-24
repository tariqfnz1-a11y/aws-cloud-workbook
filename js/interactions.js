// ============================================================
// INTERACTIONS — drag-and-drop, simulations, jigsaw
// ============================================================

// --- Drag-and-Drop Sorting Engine ---
// Usage: renderDragSort({ items: [...], zones: [...], correct: {item: zone} })
function renderDragSort(data) {
  const area = document.getElementById("interactionArea");
  area.innerHTML = `
    <div class="drag-pool" id="dragPool"></div>
    <div id="zoneContainer"></div>
    <button class="action-btn" id="checkDrag">Check Answers</button>
    <p class="sim-result" id="dragResult"></p>
  `;

  const pool = document.getElementById("dragPool");
  const zoneContainer = document.getElementById("zoneContainer");

  data.items.forEach(item => {
    const el = document.createElement("div");
    el.className = "drag-item";
    el.draggable = true;
    el.textContent = item;
    el.dataset.item = item;
    el.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", item);
    });
    // Tap fallback (mobile)
    el.addEventListener("click", () => {
      document.querySelectorAll(".drag-item").forEach(x => x.classList.remove("selected"));
      el.classList.add("selected");
    });
    pool.appendChild(el);
  });

  data.zones.forEach(zone => {
    const z = document.createElement("div");
    z.className = "drop-zone";
    z.dataset.zone = zone;
    z.innerHTML = `<h4>${zone}</h4>`;
    z.addEventListener("dragover", e => {
      e.preventDefault();
      z.classList.add("over");
    });
    z.addEventListener("dragleave", () => z.classList.remove("over"));
    z.addEventListener("drop", e => {
      e.preventDefault();
      z.classList.remove("over");
      const item = e.dataTransfer.getData("text/plain");
      moveItem(item, z);
    });
    // Tap fallback: click zone to place selected item
    z.addEventListener("click", () => {
      const sel = document.querySelector(".drag-item.selected");
      if (sel) {
        moveItem(sel.dataset.item, z);
        sel.classList.remove("selected");
      }
    });
    zoneContainer.appendChild(z);
  });

  function moveItem(itemText, zoneEl) {
    const itemEl = [...document.querySelectorAll(".drag-item")]
      .find(x => x.dataset.item === itemText);
    if (!itemEl) return;
    zoneEl.appendChild(itemEl);
  }

  document.getElementById("checkDrag").onclick = () => {
    let correct = 0;
    const total = data.items.length;
    document.querySelectorAll(".drop-zone").forEach(zoneEl => {
      const zoneName = zoneEl.dataset.zone;
      zoneEl.querySelectorAll(".drag-item").forEach(itemEl => {
        if (data.correct[itemEl.dataset.item] === zoneName) correct++;
      });
    });
    const result = document.getElementById("dragResult");
    if (correct === total) {
      result.textContent = `🎉 Perfect! ${correct}/${total} correct.`;
      result.style.color = "var(--success)";
      markModuleComplete(currentModule);
    } else {
      result.textContent = `You got ${correct}/${total}. Try again!`;
      result.style.color = "var(--fail)";
    }
  };
}

// --- AZ Failure Simulator ---
function renderFailureSim() {
  const area = document.getElementById("interactionArea");
  area.innerHTML = `
    <div class="az-row">
      <div class="az" id="azA">AZ-a <span class="status">🟢 Running</span></div>
      <div class="az" id="azB">AZ-b <span class="status">🟢 Running</span></div>
      <div class="az" id="azC">AZ-c <span class="status">🟢 Running</span></div>
    </div>
    <div style="text-align:center">
      <button class="action-btn" id="simulateFail">⚡ Simulate AZ-a Power Failure</button>
    </div>
    <p class="sim-result" id="simResult"></p>
  `;

  document.getElementById("simulateFail").onclick = () => {
    const a = document.getElementById("azA");
    a.classList.add("failed");
    a.querySelector(".status").textContent = "🔴 Down";
    document.getElementById("simResult").textContent =
      "✅ Website still reachable! AZ-b and AZ-c are handling traffic.";
    document.getElementById("simResult").style.color = "var(--success)";
    markModuleComplete(currentModule);
  };
}

// --- Jigsaw (EC2 components) ---
function renderJigsaw() {
  const components = [
    { name: "AMI", slot: "OS + software template" },
    { name: "Instance Type", slot: "CPU + memory size" },
    { name: "Key Pair", slot: "Door key (lock + private key)" },
    { name: "Security Group", slot: "Doorman (who can enter)" },
    { name: "VPC", slot: "Street / network" }
  ];
  const area = document.getElementById("interactionArea");
  area.innerHTML = `
    <div class="drag-pool" id="jigsawPool">
      ${components.map(c => `<div class="drag-item" draggable="true" data-item="${c.name}">${c.name}</div>`).join("")}
    </div>
    <div id="jigsawSlots">
      ${components.map(c => `<div class="drop-zone" data-zone="${c.slot}"><h4>${c.slot}</h4></div>`).join("")}
    </div>
    <button class="action-btn" id="checkJigsaw">Check Answers</button>
    <p class="sim-result" id="jigsawResult"></p>
  `;

  // Wire drag events
  document.querySelectorAll("#jigsawPool .drag-item").forEach(el => {
    el.addEventListener("dragstart", e => e.dataTransfer.setData("text/plain", el.dataset.item));
    el.addEventListener("click", () => {
      document.querySelectorAll(".drag-item").forEach(x => x.classList.remove("selected"));
      el.classList.add("selected");
    });
  });
  document.querySelectorAll("#jigsawSlots .drop-zone").forEach(z => {
    z.addEventListener("dragover", e => { e.preventDefault(); z.classList.add("over"); });
    z.addEventListener("dragleave", () => z.classList.remove("over"));
    z.addEventListener("drop", e => {
      e.preventDefault(); z.classList.remove("over");
      const item = [...document.querySelectorAll(".drag-item")]
        .find(x => x.dataset.item === e.dataTransfer.getData("text/plain"));
      if (item) z.appendChild(item);
    });
    z.addEventListener("click", () => {
      const sel = document.querySelector(".drag-item.selected");
      if (sel) { z.appendChild(sel); sel.classList.remove("selected"); }
    });
  });

  document.getElementById("checkJigsaw").onclick = () => {
    let correct = 0;
    const total = components.length;
    components.forEach(c => {
      const zone = document.querySelector(`.drop-zone[data-zone="${c.slot}"]`);
      const item = zone.querySelector(".drag-item");
      if (item && item.dataset.item === c.name) correct++;
    });
    const r = document.getElementById("jigsawResult");
    if (correct === total) {
      r.textContent = `🎉 Perfect! ${correct}/${total}.`;
      r.style.color = "var(--success)";
      markModuleComplete(currentModule);
    } else {
      r.textContent = `You got ${correct}/${total}. Try again!`;
      r.style.color = "var(--fail)";
    }
  };
}
