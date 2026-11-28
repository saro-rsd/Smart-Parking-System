const DEFAULT_DATA = {
  clients: [
    { clientId: 1, clientName: "Nova Holdings", email: "ops@novaholdings.lk" },
    {
      clientId: 2,
      clientName: "Orion Tech Park",
      email: "parking@orionpark.lk",
    },
  ],
  users: [
    {
      userId: 104,
      clientId: 1,
      fullName: "Tharindu Fernando",
      emailId: "tharindu@novaholdings.lk",
      role: "Gate Operator",
    },
    {
      userId: 105,
      clientId: 2,
      fullName: "Ishara Wijesinghe",
      emailId: "ishara@orionpark.lk",
      role: "Gate Operator",
    },
    {
      userId: 101,
      clientId: 1,
      fullName: "Sarosha Rashmika",
      emailId: "sarosha@novaholdings.lk",
      role: "System Owner",
    },
    {
      userId: 102,
      clientId: 1,
      fullName: "Nimal Perera",
      emailId: "nimal@novaholdings.lk",
      role: "Gate Supervisor",
    },
    {
      userId: 103,
      clientId: 2,
      fullName: "Dilani Silva",
      emailId: "dilani@orionpark.lk",
      role: "Site Manager",
    },
  ],
  sites: [
    { siteId: 1, clientId: 1, siteName: "Main Campus", city: "Colombo 03" },
    {
      siteId: 2,
      clientId: 1,
      siteName: "City Tower Annex",
      city: "Colombo 02",
    },
    {
      siteId: 3,
      clientId: 2,
      siteName: "Orion Innovation Hub",
      city: "Colombo 09",
    },
  ],
  buildings: [
    { buildingId: 1, siteId: 1, buildingName: "Block A" },
    { buildingId: 2, siteId: 1, buildingName: "Block B" },
    { buildingId: 3, siteId: 2, buildingName: "North Wing" },
    { buildingId: 4, siteId: 3, buildingName: "Tower 01" },
  ],
  floors: [
    {
      floorId: 1,
      buildingId: 1,
      floorName: "Floor 1",
      totalSpots: 20,
      inactiveSlots: [10, 14, 20],
    },
    {
      floorId: 2,
      buildingId: 1,
      floorName: "Floor 2",
      totalSpots: 20,
      inactiveSlots: [19, 20],
    },
    {
      floorId: 3,
      buildingId: 2,
      floorName: "Ground Floor",
      totalSpots: 40,
      inactiveSlots: [5, 18],
    },
    {
      floorId: 4,
      buildingId: 3,
      floorName: "Basement P1",
      totalSpots: 40,
      inactiveSlots: [1, 2],
    },
  ],
  parkings: [
    {
      parkingId: 501,
      clientId: 1,
      siteId: 1,
      buildingId: 1,
      floorId: 1,
      spotNo: 3,
      vehicleNo: "WP CBA 1234",
      vehicleType: "Car",
      inTime: "2026-11-28T18:15:00",
      outTime: null,
      extraCharge: 0,
      status: "Active",
    },
    {
      parkingId: 502,
      clientId: 1,
      siteId: 1,
      buildingId: 1,
      floorId: 1,
      spotNo: 7,
      vehicleNo: "WP AUD 5678",
      vehicleType: "Car",
      inTime: "2026-11-28T16:10:00",
      outTime: "2026-11-28T18:32:00",
      extraCharge: 350,
      status: "Completed",
    },
    {
      parkingId: 503,
      clientId: 1,
      siteId: 1,
      buildingId: 1,
      floorId: 2,
      spotNo: 4,
      vehicleNo: "WP KAV 9012",
      vehicleType: "EV",
      inTime: "2026-11-28T17:40:00",
      outTime: null,
      extraCharge: 0,
      status: "Active",
    },
    {
      parkingId: 504,
      clientId: 1,
      siteId: 1,
      buildingId: 1,
      floorId: 1,
      spotNo: 12,
      vehicleNo: "WP BKK 3456",
      vehicleType: "Car",
      inTime: "2026-11-28T15:05:00",
      outTime: "2026-11-28T17:58:00",
      extraCharge: 250,
      status: "Completed",
    },
    {
      parkingId: 505,
      clientId: 1,
      siteId: 1,
      buildingId: 1,
      floorId: 2,
      spotNo: 9,
      vehicleNo: "WP JAY 7890",
      vehicleType: "Car",
      inTime: "2026-11-28T17:50:00",
      outTime: null,
      extraCharge: 0,
      status: "Active",
    },
    {
      parkingId: 506,
      clientId: 1,
      siteId: 1,
      buildingId: 1,
      floorId: 1,
      spotNo: 17,
      vehicleNo: "WP CAR 4410",
      vehicleType: "Van",
      inTime: "2026-11-28T16:30:00",
      outTime: null,
      extraCharge: 0,
      status: "Active",
    },
  ],
};

function loadSandboxStore() {
  const raw = localStorage.getItem("parkeas_db_v2");
  if (raw) {
    try {
      const saved = JSON.parse(raw);
      if (saved && Array.isArray(saved.sites) && Array.isArray(saved.users))
        return saved;
      throw new Error("old shape");
    } catch (_) {}
  }
  const clone = JSON.parse(JSON.stringify(DEFAULT_DATA));
  localStorage.setItem("parkeas_db_v2", JSON.stringify(clone));
  return clone;
}

let DB = loadSandboxStore();
const persistDB = () =>
  localStorage.setItem("parkeas_db_v2", JSON.stringify(DB));

const Config = {
  liveMode: localStorage.getItem("parkeas_live") === "true",
  apiBase:
    localStorage.getItem("parkeas_base") || "https://your-api-domain.com/api",
};

/*Rest API Connect*/

class SmartParkingAPI {
  static async request(method, endpoint, body = null) {
    const opts = {
      method,
      headers: { "Content-Type": "application/json" },
    };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(`${Config.apiBase}${endpoint}`, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}: Request failed`);
    const payload = await res.json();
    if (payload && typeof payload.result === "boolean") {
      if (!payload.result)
        throw new Error(payload.message || "Operation failed");
      return payload;
    }
    return { result: true, message: "OK", data: payload };
  }

  static async login(creds) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/login", creds);
    return {
      result: true,
      message: "Authenticated",
      data: {
        fullName: "Sarosha Rashmika",
        emailId: creds.emailId,
        role: "System Owner",
      },
    };
  }

  static async register(user) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/register", user);
    const { password, ...safeUser } = user; // never keep passwords in localStorage
    const created = { userId: Date.now(), role: "Operator", ...safeUser };
    DB.users.push(created);
    persistDB();
    return { result: true, message: "Operator registered", data: created };
  }

  static async deleteUserById(id) {
    if (Config.liveMode)
      return this.request("DELETE", `/SmartParking/deleteUserById?id=${id}`);
    DB.users = DB.users.filter((u) => u.userId !== Number(id));
    persistDB();
    return { result: true, message: "User deleted" };
  }

  static async addClient(client) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/AddClient", client);
    const created = { clientId: Date.now(), ...client };
    DB.clients.push(created);
    persistDB();
    return { result: true, message: "Client created", data: created };
  }

  static async deleteClient(id) {
    if (Config.liveMode)
      return this.request("POST", `/SmartParking/DeleteClient?id=${id}`);
    DB.sites
      .filter((x) => x.clientId === Number(id))
      .forEach((x) => removeSiteCascade(x.siteId));
    DB.users = DB.users.filter((u) => u.clientId !== Number(id));
    DB.clients = DB.clients.filter((c) => c.clientId !== Number(id));
    persistDB();
    return { result: true, message: "Client removed" };
  }

  static async addClientSite(siteData) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/AddClientSite", siteData);
    const siteId = Date.now();
    DB.sites.push({
      siteId,
      clientId: Number(siteData.clientId),
      siteName: siteData.siteName,
      city: siteData.city,
    });
    const bId = siteId + 1;
    DB.buildings.push({
      buildingId: bId,
      siteId,
      buildingName: siteData.buildingName,
    });
    DB.floors.push({
      floorId: siteId + 2,
      buildingId: bId,
      floorName: "Floor 1",
      totalSpots: 20,
      inactiveSlots: [],
    });
    persistDB();
    return { result: true, message: "Site & building created" };
  }

  static async deleteSite(id) {
    if (Config.liveMode)
      return this.request("POST", `/SmartParking/DeleteSite?id=${id}`);
    removeSiteCascade(Number(id));
    persistDB();
    return { result: true, message: "Site deleted" };
  }

  static async addFloor(floorData) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/AddFloor", floorData);
    DB.floors.push({
      floorId: Date.now(),
      buildingId: Number(floorData.buildingId),
      floorName: floorData.floorName,
      totalSpots: Number(floorData.totalSpots),
      inactiveSlots: [],
    });
    persistDB();
    return { result: true, message: "Floor created" };
  }

  static async deleteFloor(id) {
    if (Config.liveMode)
      return this.request("POST", `/SmartParking/DeleteFloor?id=${id}`);
    DB.parkings = DB.parkings.filter((p) => p.floorId !== Number(id));
    DB.floors = DB.floors.filter((f) => f.floorId !== Number(id));
    persistDB();
    return { result: true, message: "Floor deleted" };
  }

  static async addParking(entry) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/AddParking", entry);
    const rec = {
      parkingId: Date.now(),
      ...entry,
      inTime: new Date().toISOString(),
      outTime: null,
      extraCharge: 0,
      status: "Active",
    };
    DB.parkings.unshift(rec);
    persistDB();
    return { result: true, message: `Checked in ${rec.vehicleNo}`, data: rec };
  }

  static async marExit(exitPayload) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/MarExit", exitPayload);
    const item = DB.parkings.find(
      (p) => p.parkingId === Number(exitPayload.parkingId),
    );
    if (item) {
      item.outTime = new Date().toISOString();
      item.extraCharge = Number(exitPayload.extraCharge || 0);
      item.status = "Completed";
      persistDB();
    }
    return { result: true, message: "Vehicle exit processed", data: item };
  }

  static async deleteParking(id) {
    if (Config.liveMode)
      return this.request("POST", `/SmartParking/DeleteParking?id=${id}`);
    DB.parkings = DB.parkings.filter((p) => p.parkingId !== Number(id));
    persistDB();
    return { result: true, message: "Parking record deleted" };
  }

  static async getAdminAllParkings(filters) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/GetAdminAllParkings", filters);
    return { result: true, data: DB.parkings };
  }
}

/*State & Navigation*/

const State = {
  siteId: 1,
  buildingId: 1,
  floorId: 1,
  liveBayFilter: "ALL",
  previewFloorId: 1,
  charts: {},
};

document.addEventListener("DOMContentLoaded", () => {
  bindNavigationPills();
  bindShortcuts();
  syncSettingsUI();
  initCharts();
  initPresence();
  refreshUI();
  // keep parked-duration figures fresh while the Live view is open
  setInterval(() => {
    if (!$("view-live").classList.contains("d-none")) renderLiveParkingView();
  }, 30000);
});

function bindNavigationPills() {
  document.querySelectorAll("[data-view]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(link.dataset.view);
    });
  });
}

function navigateTo(viewName) {
  document
    .querySelectorAll(".app-section")
    .forEach((sec) => sec.classList.add("d-none"));
  const activeSec = document.getElementById(`view-${viewName}`);
  if (activeSec) activeSec.classList.remove("d-none");

  document.querySelectorAll("[data-view]").forEach((link) => {
    link.classList.toggle("active", link.dataset.view === viewName);
  });

  if (viewName === "reports") updateReportsView();
}

/*Overview Dashboard Logic*/

function onGlobalSiteChange(val) {
  State.siteId = Number(val);
  refreshUI();
}

function onOverviewBuildingChange() {
  State.buildingId = Number(document.getElementById("ovBuildingSelect").value);
  refreshUI();
}

/* Live Parking View */

function onLiveCascade(level) {
  const cId = Number(document.getElementById("liveClientFilter").value);
  const sSel = document.getElementById("liveSiteFilter");
  const bSel = document.getElementById("liveBuildingFilter");
  const fSel = document.getElementById("liveFloorFilter");

  if (level === "client") {
    const sites = DB.sites.filter((s) => s.clientId === cId);
    sSel.innerHTML = sites
      .map((s) => `<option value="${s.siteId}">${s.siteName}</option>`)
      .join("");
  }
  if (level === "client" || level === "site") {
    const sId = Number(sSel.value);
    const blds = DB.buildings.filter((b) => b.siteId === sId);
    bSel.innerHTML = blds
      .map((b) => `<option value="${b.buildingId}">${b.buildingName}</option>`)
      .join("");
  }
  const bId = Number(bSel.value);
  const flrs = DB.floors.filter((f) => f.buildingId === bId);
  fSel.innerHTML = flrs
    .map((f) => `<option value="${f.floorId}">${f.floorName}</option>`)
    .join("");
  renderLiveParkingView();
}

function setLiveBayFilter(status, btn) {
  State.liveBayFilter = status;
  document.querySelectorAll("#liveStatusFilterGroup .btn").forEach((b) => {
    b.classList.remove("active", "btn-primary");
    if (b.dataset.status === "ALL") b.classList.add("btn-outline-primary");
  });
  btn.classList.remove("btn-outline-primary");
  btn.classList.add("active", "btn-primary");
  renderLiveParkingView();
}

function renderLiveParkingView() {
  const fId = Number(document.getElementById("liveFloorFilter").value);
  const floor = DB.floors.find((f) => f.floorId === fId);
  const grid = document.getElementById("liveFloorBayCards");
  if (!floor) {
    grid.innerHTML =
      '<div class="col-12 text-secondary">No floor available.</div>';
    return;
  }

  const active = DB.parkings.filter(
    (p) => p.floorId === fId && p.status === "Active",
  );
  const inactiveSet = new Set(floor.inactiveSlots || []);
  let cardsHtml = "";
  let shown = 0;

  for (let i = 1; i <= floor.totalSpots; i++) {
    const rec = active.find((p) => Number(p.spotNo) === i);
    const isInact = inactiveSet.has(i);
    const status = isInact ? "INACTIVE" : rec ? "OCCUPIED" : "AVAILABLE";
    if (State.liveBayFilter !== "ALL" && State.liveBayFilter !== status)
      continue;
    shown++;
    const num = String(i).padStart(2, "0");

    cardsHtml += `
        <div class="col-6 col-sm-4 col-md-3 col-xl-2">
          <div class="card h-100 rounded-3 border ${
            status === "AVAILABLE"
              ? "border-success bg-success bg-opacity-10"
              : status === "OCCUPIED"
                ? "border-warning bg-warning bg-opacity-10"
                : "border-secondary bg-secondary bg-opacity-10"
          }">
            <div class="card-body p-2 text-center d-flex flex-column justify-content-between">
              <div>
                <div class="fw-bold">Bay ${num}</div>
                <span class="badge ${status === "AVAILABLE" ? "text-bg-success" : status === "OCCUPIED" ? "text-bg-warning" : "text-bg-secondary"} my-1">
                  ${status}
                </span>
                <div class="small fw-semibold text-truncate">${rec ? rec.vehicleNo : isInact ? "Maintenance" : "Open"}</div>
              </div>
              ${
                status === "AVAILABLE"
                  ? `<button class="btn btn-success btn-sm rounded-pill mt-2" onclick="openCheckInModal(${floor.floorId}, ${i})">Park</button>`
                  : status === "OCCUPIED"
                    ? `<button class="btn btn-warning btn-sm rounded-pill mt-2 fw-semibold" onclick="openCheckOutModal(${rec.parkingId})">Exit</button>`
                    : ""
              }
            </div>
          </div>
        </div>
      `;
  }

  document.getElementById("liveFloorSummaryText").textContent =
    `Showing ${shown} of ${floor.totalSpots} bays`;
  grid.innerHTML = cardsHtml;

  //Active Vehicle Table

  const tbody = document.getElementById("liveActiveVehiclesTbody");
  const allActive = DB.parkings.filter((p) => p.status === "Active");
  tbody.innerHTML =
    allActive
      .map((p) => {
        const site = DB.sites.find((s) => s.siteId === p.siteId);
        const bld = DB.buildings.find((b) => b.buildingId === p.buildingId);
        const flr = DB.floors.find((f) => f.floorId === p.floorId);
        const mins = Math.max(
          1,
          Math.round((Date.now() - new Date(p.inTime).getTime()) / 60000),
        );
        return `
        <tr>
          <td class="fw-bold text-info">${p.vehicleNo}</td>
          <td>${site?.siteName || ""} / ${bld?.buildingName || ""} / ${flr?.floorName || ""}</td>
          <td><span class="badge text-bg-warning">Bay ${String(p.spotNo).padStart(2, "0")}</span></td>
          <td class="small">${new Date(p.inTime).toLocaleString()}</td>
          <td class="small">${mins} mins</td>
          <td class="text-end">
            <button class="btn btn-warning btn-sm rounded-pill fw-semibold" onclick="openCheckOutModal(${p.parkingId})">
              Check-Out
            </button>
          </td>
        </tr>
      `;
      })
      .join("") ||
    '<tr><td colspan="6" class="text-center text-secondary py-3">No active parked vehicles.</td></tr>';
}

/*Sites, Floors, Logs, Reports & Clients/Users Views */

function renderSitesGrid() {
  const container = document.getElementById("sitesCardsGrid");
  container.innerHTML = DB.sites
    .map((site) => {
      const client = DB.clients.find((c) => c.clientId === site.clientId);
      const blds = DB.buildings.filter((b) => b.siteId === site.siteId);
      return `
        <div class="col-12 col-md-6 col-xl-4">
          <div class="card glass-surface rounded-4 shadow-sm h-100">
            <div class="card-body d-flex flex-column justify-content-between">
              <div>
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge text-bg-primary rounded-pill">${client?.clientName || "Client"}</span>
                  <button class="btn btn-outline-danger btn-sm rounded-circle" onclick="deleteSiteAction(${site.siteId})"><i class="bi bi-trash"></i></button>
                </div>
                <h5 class="fw-bold text-white mb-1">${site.siteName}</h5>
                <p class="text-secondary small mb-3"><i class="bi bi-geo-alt me-1"></i>${site.city}</p>
                <div class="d-flex flex-wrap gap-1">
                  ${blds.map((b) => `<span class="badge bg-primary-subtle text-info border border-primary">${b.buildingName}</span>`).join("")}
                </div>
              </div>
              <div class="mt-3 pt-3 border-top d-flex justify-content-between align-items-center">
                <small class="text-secondary">ID #${site.siteId}</small>
                <button class="btn btn-primary btn-sm rounded-pill" onclick="onGlobalSiteChange(${site.siteId}); navigateTo('overview');">View Layout</button>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderFloorsTable() {
  const tbody = document.getElementById("floorsManagementTbody");
  tbody.innerHTML = DB.floors
    .map((f) => {
      const bld = DB.buildings.find((b) => b.buildingId === f.buildingId);
      const site = bld ? DB.sites.find((s) => s.siteId === bld.siteId) : null;
      const occ = DB.parkings.filter(
        (p) => p.floorId === f.floorId && p.status === "Active",
      ).length;
      const avail = Math.max(
        0,
        f.totalSpots - occ - (f.inactiveSlots?.length || 0),
      );
      return `
        <tr style="cursor:pointer;" onclick="previewFloorSpots(${f.floorId})">
          <td>#${f.floorId}</td>
          <td class="fw-bold text-white">${f.floorName}</td>
          <td>${bld?.buildingName || ""} <span class="text-secondary small">(${site?.siteName || ""})</span></td>
          <td><span class="badge text-bg-primary">${f.totalSpots}</span></td>
          <td><span class="badge text-bg-success">${avail}</span></td>
          <td><span class="badge text-bg-warning">${occ}</span></td>
          <td class="text-end">
            <button class="btn btn-outline-danger btn-sm rounded-pill" onclick="event.stopPropagation(); deleteFloorAction(${f.floorId})">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
  previewFloorSpots(State.previewFloorId);
}

function previewFloorSpots(floorId) {
  State.previewFloorId = floorId;
  const floor = DB.floors.find((f) => f.floorId === floorId) || DB.floors[0];
  if (!floor) return;
  document.getElementById("floorPreviewTitle").textContent =
    `Spot Preview — ${floor.floorName} (${floor.totalSpots} Spots)`;
  const active = new Set(
    DB.parkings
      .filter((p) => p.floorId === floor.floorId && p.status === "Active")
      .map((p) => Number(p.spotNo)),
  );
  const inactive = new Set(floor.inactiveSlots || []);

  let html = "";
  for (let i = 1; i <= floor.totalSpots; i++) {
    const cls = inactive.has(i)
      ? "text-bg-secondary"
      : active.has(i)
        ? "text-bg-warning"
        : "text-bg-success";
    html += `<span class="badge ${cls} p-2" role="button" title="Click to toggle service" style="min-width:44px;cursor:pointer" onclick="toggleSpotService(${floor.floorId}, ${i})">${String(i).padStart(2, "0")}</span>`;
  }
  document.getElementById("floorSpotPreviewGrid").innerHTML = html;
}

function renderVehicleLogs() {
  const qPlate = document
    .getElementById("filterLogPlate")
    .value.trim()
    .toLowerCase();
  const qStatus = document.getElementById("filterLogStatus").value;
  const qFrom = document.getElementById("filterLogFrom").value;
  const qTo = document.getElementById("filterLogTo").value;

  let rows = [...DB.parkings];
  if (qPlate)
    rows = rows.filter((p) => p.vehicleNo.toLowerCase().includes(qPlate));
  if (qStatus !== "ALL") rows = rows.filter((p) => p.status === qStatus);
  if (qFrom) rows = rows.filter((p) => p.inTime.slice(0, 10) >= qFrom);
  if (qTo) rows = rows.filter((p) => p.inTime.slice(0, 10) <= qTo);

  document.getElementById("vehicleLogsTbody").innerHTML =
    rows
      .map((p) => {
        const site = DB.sites.find((s) => s.siteId === p.siteId);
        const bld = DB.buildings.find((b) => b.buildingId === p.buildingId);
        const flr = DB.floors.find((f) => f.floorId === p.floorId);
        const isAct = p.status === "Active";
        return `
        <tr>
          <td class="fw-bold text-white">${p.vehicleNo}</td>
          <td class="small">${site?.siteName || ""} / ${bld?.buildingName || ""} / ${flr?.floorName || ""}</td>
          <td><span class="badge text-bg-secondary">Bay ${String(p.spotNo).padStart(2, "0")}</span></td>
          <td class="small">${new Date(p.inTime).toLocaleString()}</td>
          <td class="small">${p.outTime ? new Date(p.outTime).toLocaleString() : "—"}</td>
          <td>${p.extraCharge ? `LKR ${Number(p.extraCharge).toFixed(2)}` : "—"}</td>
          <td><span class="badge ${isAct ? "text-bg-success" : "text-bg-warning"}">${isAct ? "Active" : "Completed"}</span></td>
          <td class="text-end">
            ${isAct ? `<button class="btn btn-warning btn-sm rounded-pill me-1 fw-semibold" onclick="openCheckOutModal(${p.parkingId})">Exit</button>` : ""}
            <button class="btn btn-outline-danger btn-sm rounded-circle" onclick="deleteParkingAction(${p.parkingId})"><i class="bi bi-trash"></i></button>
          </td>
        </tr>
      `;
      })
      .join("") ||
    '<tr><td colspan="8" class="text-center text-secondary py-4">No matching logs found.</td></tr>';
}

async function searchAdminParkings() {
  await SmartParkingAPI.getAdminAllParkings({
    vehicleNo: document.getElementById("filterLogPlate").value.trim(),
    status: document.getElementById("filterLogStatus").value,
    fromDate: document.getElementById("filterLogFrom").value || null,
    toDate: document.getElementById("filterLogTo").value || null,
  });
  renderVehicleLogs();
  showToast("Filtered logs via GetAdminAllParkings.", "info");
}

function clearLogFilters() {
  document.getElementById("filterLogPlate").value = "";
  document.getElementById("filterLogStatus").value = "ALL";
  document.getElementById("filterLogFrom").value = "";
  document.getElementById("filterLogTo").value = "";
  renderVehicleLogs();
}

function renderClientsAndUsers() {
  document.getElementById("clientsCardsRow").innerHTML = DB.clients
    .map(
      (c) => `
      <div class="col-12 col-md-6">
        <div class="card glass-surface rounded-4 shadow-sm">
          <div class="card-body d-flex align-items-center justify-content-between">
            <div>
              <h6 class="fw-bold text-white mb-1">${c.clientName}</h6>
              <small class="text-secondary">${c.email} &bull; ID #${c.clientId}</small>
            </div>
            <button class="btn btn-outline-danger btn-sm rounded-circle" onclick="deleteClientAction(${c.clientId})"><i class="bi bi-trash"></i></button>
          </div>
        </div>
      </div>
    `,
    )
    .join("");

  const uFilter = document.getElementById("usersClientFilter");
  uFilter.innerHTML =
    `<option value="">All Clients</option>` +
    DB.clients
      .map((c) => `<option value="${c.clientId}">${c.clientName}</option>`)
      .join("");
  renderUsersTable();
}

function renderUsersTable() {
  const cId = document.getElementById("usersClientFilter").value;
  const list = DB.users.filter((u) => !cId || u.clientId === Number(cId));
  document.getElementById("usersListTbody").innerHTML = list
    .map((u) => {
      const client = DB.clients.find((c) => c.clientId === u.clientId);
      return `
        <tr>
          <td>#${u.userId}</td>
          <td class="fw-bold text-white">${u.fullName}</td>
          <td class="small text-secondary">${u.emailId}</td>
          <td>${client?.clientName || "—"}</td>
          <td><span class="badge text-bg-primary">${u.role || "Operator"}</span></td>
          <td class="text-end">
            <button class="btn btn-outline-danger btn-sm rounded-circle" onclick="deleteUserAction(${u.userId})"><i class="bi bi-trash"></i></button>
          </td>
        </tr>
      `;
    })
    .join("");
}

/*Model Form Handlers*/

function openCheckInModal(floorId = null, spotNo = null) {
  const fSel = document.getElementById("ciFloorSelect");
  fSel.innerHTML = DB.floors
    .map((f) => {
      const b = DB.buildings.find((x) => x.buildingId === f.buildingId);
      return `<option value="${f.floorId}">${b ? b.buildingName + " - " : ""}${f.floorName}</option>`;
    })
    .join("");
  if (floorId) fSel.value = floorId;
  populateCheckInSpots(spotNo);
  document.getElementById("ciPlateInput").value = "";
  new bootstrap.Modal(document.getElementById("checkInModal")).show();
}

function populateCheckInSpots(preSpot = null) {
  const fId = Number(document.getElementById("ciFloorSelect").value);
  const floor = DB.floors.find((f) => f.floorId === fId) || DB.floors[0];
  const occupied = new Set(
    DB.parkings
      .filter((p) => p.floorId === fId && p.status === "Active")
      .map((p) => Number(p.spotNo)),
  );
  const inactive = new Set(floor.inactiveSlots || []);
  let opts = "";
  for (let i = 1; i <= floor.totalSpots; i++) {
    if (!occupied.has(i) && !inactive.has(i)) {
      opts += `<option value="${i}" ${Number(preSpot) === i ? "selected" : ""}>Bay ${String(i).padStart(2, "0")}</option>`;
    }
  }
  document.getElementById("ciSpotSelect").innerHTML =
    opts || '<option value="">Full</option>';
}

async function handleCheckInSubmit(e) {
  e.preventDefault();
  const fId = Number(document.getElementById("ciFloorSelect").value);
  const floor = DB.floors.find((f) => f.floorId === fId);
  const bld = DB.buildings.find((b) => b.buildingId === floor.buildingId);
  const site = DB.sites.find((s) => s.siteId === bld.siteId);

  const res = await SmartParkingAPI.addParking({
    clientId: site.clientId,
    siteId: site.siteId,
    buildingId: bld.buildingId,
    floorId: fId,
    spotNo: Number(document.getElementById("ciSpotSelect").value),
    vehicleNo: document
      .getElementById("ciPlateInput")
      .value.trim()
      .toUpperCase(),
    vehicleType: document.getElementById("ciTypeSelect").value,
  });

  bootstrap.Modal.getInstance(document.getElementById("checkInModal")).hide();
  showToast(res.message, "success");
  refreshUI();
}

function openCheckOutModal(parkingId) {
  const rec = DB.parkings.find((p) => p.parkingId === Number(parkingId));
  if (!rec) return;
  const hours = Math.max(
    1,
    Math.ceil((Date.now() - new Date(rec.inTime).getTime()) / 3600000),
  );
  document.getElementById("coParkingId").value = rec.parkingId;
  document.getElementById("coPlateLabel").textContent = rec.vehicleNo;
  document.getElementById("coBayLabel").textContent =
    `Bay ${String(rec.spotNo).padStart(2, "0")}`;
  document.getElementById("coDurationLabel").textContent = `${hours} hr(s)`;
  document.getElementById("coExtraChargeInput").value = (hours * 150).toFixed(
    2,
  );
  new bootstrap.Modal(document.getElementById("checkOutModal")).show();
}

async function handleCheckOutSubmit(e) {
  e.preventDefault();
  const res = await SmartParkingAPI.marExit({
    parkingId: Number(document.getElementById("coParkingId").value),
    extraCharge: Number(document.getElementById("coExtraChargeInput").value),
  });
  bootstrap.Modal.getInstance(document.getElementById("checkOutModal")).hide();
  showToast(res.message, "warning");
  refreshUI();
}

function openSiteModal() {
  document.getElementById("siteClientSelect").innerHTML = DB.clients
    .map((c) => `<option value="${c.clientId}">${c.clientName}</option>`)
    .join("");
  new bootstrap.Modal(document.getElementById("siteModal")).show();
}

async function handleAddSiteSubmit(e) {
  e.preventDefault();
  await SmartParkingAPI.addClientSite({
    clientId: Number(document.getElementById("siteClientSelect").value),
    siteName: document.getElementById("siteNameInput").value.trim(),
    city: document.getElementById("siteCityInput").value.trim(),
    buildingName: document.getElementById("siteBuildingInput").value.trim(),
  });
  bootstrap.Modal.getInstance(document.getElementById("siteModal")).hide();
  showToast("New site & building created.", "success");
  refreshUI();
}

async function deleteSiteAction(id) {
  if (
    !confirm(
      "Delete this site and everything inside it? This cannot be undone.",
    )
  )
    return;
  await SmartParkingAPI.deleteSite(id);
  showToast("Site deleted.", "info");
  refreshUI();
}

function openFloorModal() {
  document.getElementById("floorBuildingSelect").innerHTML = DB.buildings
    .map((b) => `<option value="${b.buildingId}">${b.buildingName}</option>`)
    .join("");
  new bootstrap.Modal(document.getElementById("floorModal")).show();
}

async function handleAddFloorSubmit(e) {
  e.preventDefault();
  await SmartParkingAPI.addFloor({
    buildingId: Number(document.getElementById("floorBuildingSelect").value),
    floorName: document.getElementById("floorNameInput").value.trim(),
    totalSpots: Number(document.getElementById("floorSpotsInput").value),
  });
  bootstrap.Modal.getInstance(document.getElementById("floorModal")).hide();
  showToast("Floor added.", "success");
  refreshUI();
}

async function deleteFloorAction(id) {
  if (
    !confirm(
      "Delete this floor and its parking records? This cannot be undone.",
    )
  )
    return;
  await SmartParkingAPI.deleteFloor(id);
  showToast("Floor removed.", "info");
  refreshUI();
}

async function deleteParkingAction(id) {
  if (!confirm("Delete this parking record? This cannot be undone.")) return;
  await SmartParkingAPI.deleteParking(id);
  showToast("Parking log removed.", "info");
  refreshUI();
}

async function handleAddClientSubmit(e) {
  e.preventDefault();
  await SmartParkingAPI.addClient({
    clientName: document.getElementById("newClientName").value.trim(),
    email: document.getElementById("newClientEmail").value.trim(),
  });
  bootstrap.Modal.getInstance(document.getElementById("addClientModal")).hide();
  showToast("Client added.", "success");
  refreshUI();
}

async function deleteClientAction(id) {
  if (
    !confirm(
      "Delete this client with its sites and users? This cannot be undone.",
    )
  )
    return;
  await SmartParkingAPI.deleteClient(id);
  showToast("Client removed.", "info");
  refreshUI();
}

function openRegisterUserModal() {
  document.getElementById("regUserClientSelect").innerHTML = DB.clients
    .map((c) => `<option value="${c.clientId}">${c.clientName}</option>`)
    .join("");
  new bootstrap.Modal(document.getElementById("registerUserModal")).show();
}

async function handleRegisterUserSubmit(e) {
  e.preventDefault();
  await SmartParkingAPI.register({
    clientId: Number(document.getElementById("regUserClientSelect").value),
    fullName: document.getElementById("regUserName").value.trim(),
    emailId: document.getElementById("regUserEmail").value.trim(),
    password: document.getElementById("regUserPassword").value,
  });
  bootstrap.Modal.getInstance(
    document.getElementById("registerUserModal"),
  ).hide();
  showToast("Operator registered.", "success");
  refreshUI();
}

async function deleteUserAction(id) {
  if (!confirm("Delete this operator? This cannot be undone.")) return;
  await SmartParkingAPI.deleteUserById(id);
  showToast("Operator removed.", "info");
  refreshUI();
}

/*API Configuration*/

function saveApiConfiguration() {
  Config.liveMode = document.getElementById("liveModeSwitch").checked;
  Config.apiBase = document
    .getElementById("apiBaseUrlField")
    .value.trim()
    .replace(/\/$/, "");
  localStorage.setItem("parkeas_live", Config.liveMode);
  localStorage.setItem("parkeas_base", Config.apiBase);
  syncSettingsUI();
  bootstrap.Modal.getInstance(
    document.getElementById("apiSettingsModal"),
  ).hide();
  showToast(
    Config.liveMode
      ? "Switched to Live REST API Mode"
      : "Switched to Sandbox Demo Mode",
    "info",
  );
  refreshUI();
}

function resetSandboxData() {
  DB = JSON.parse(JSON.stringify(DEFAULT_DATA));
  persistDB();
  bootstrap.Modal.getInstance(
    document.getElementById("apiSettingsModal"),
  ).hide();
  showToast("Demo dataset restored to defaults.", "success");
  refreshUI();
}

/*Charts & Reports*/

function initCharts() {
  if (typeof Chart === "undefined") return;
  Chart.defaults.color = "#94a3b8";
  Chart.defaults.borderColor = "rgba(148, 163, 184, 0.14)";

  const c1 = document.getElementById("overviewOccupancyChart");
  if (c1) {
    State.charts.overview = new Chart(c1, {
      type: "bar",
      data: {
        labels: ["12AM", "4AM", "8AM", "12PM", "4PM", "8PM", "12AM"],
        datasets: [
          {
            type: "line",
            label: "Occupancy %",
            data: [35, 38, 68, 84, 92, 74, 48],
            borderColor: "#3b82f6",
            backgroundColor: "#3b82f6",
            borderWidth: 3,
            tension: 0.4,
          },
          {
            type: "bar",
            label: "Available Spots",
            data: [78, 74, 48, 32, 24, 42, 68],
            backgroundColor: "rgba(37, 99, 235, 0.35)",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, max: 100 } },
      },
    });
  }

  const c2 = document.getElementById("reportSiteChart");
  if (c2) {
    State.charts.sites = new Chart(c2, {
      type: "bar",
      data: { labels: [], datasets: [] },
      options: { responsive: true, maintainAspectRatio: false },
    });
  }

  const c3 = document.getElementById("reportDonutChart");
  if (c3) {
    State.charts.donut = new Chart(c3, {
      type: "doughnut",
      data: {
        labels: ["Available", "Occupied", "Inactive"],
        datasets: [
          {
            data: [0, 0, 0],
            backgroundColor: ["#10b981", "#f59e0b", "#64748b"],
            borderWidth: 0,
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: "65%" },
    });
  }
}

function updateReportsView() {
  const tbody = document.getElementById("reportSummaryTbody");
  const siteLabels = [];
  const capData = [];
  const occData = [];

  tbody.innerHTML = DB.sites
    .map((site) => {
      const siteBldIds = DB.buildings
        .filter((b) => b.siteId === site.siteId)
        .map((b) => b.buildingId);
      const cap = DB.floors
        .filter((f) => siteBldIds.includes(f.buildingId))
        .reduce((s, f) => s + f.totalSpots, 0);
      const occ = DB.parkings.filter(
        (p) => p.siteId === site.siteId && p.status === "Active",
      ).length;
      const rev = DB.parkings
        .filter((p) => p.siteId === site.siteId)
        .reduce((s, p) => s + Number(p.extraCharge || 0), 0);
      const pct = cap ? Math.round((occ / cap) * 100) : 0;

      siteLabels.push(site.siteName);
      capData.push(cap);
      occData.push(occ);

      return `
        <tr>
          <td class="fw-bold text-white">${site.siteName}</td>
          <td>${cap}</td>
          <td>${occ}</td>
          <td><span class="badge text-bg-info">${pct}%</span></td>
          <td class="text-success fw-semibold">LKR ${rev.toFixed(2)}</td>
        </tr>
      `;
    })
    .join("");

  if (State.charts.sites) {
    State.charts.sites.data.labels = siteLabels;
    State.charts.sites.data.datasets = [
      {
        label: "Total Spots",
        data: capData,
        backgroundColor: "#2563eb",
        borderRadius: 6,
      },
      {
        label: "Occupied",
        data: occData,
        backgroundColor: "#f59e0b",
        borderRadius: 6,
      },
    ];
    State.charts.sites.update();
  }

  if (State.charts.donut) {
    const total = DB.floors.reduce((s, f) => s + f.totalSpots, 0);
    const inact = DB.floors.reduce(
      (s, f) => s + (f.inactiveSlots?.length || 0),
      0,
    );
    const occ = DB.parkings.filter((p) => p.status === "Active").length;
    State.charts.donut.data.datasets[0].data = [
      Math.max(0, total - occ - inact),
      occ,
      inact,
    ];
    State.charts.donut.update();
  }
}

function downloadReportCSV() {
  const header = [
    "ParkingID",
    "VehicleNo",
    "SpotNo",
    "InTime",
    "OutTime",
    "ExtraCharge",
    "Status",
  ];
  const lines = [header.join(",")];
  DB.parkings.forEach((p) => {
    lines.push(
      [
        p.parkingId,
        p.vehicleNo,
        p.spotNo,
        p.inTime,
        p.outTime || "",
        p.extraCharge,
        p.status,
      ].join(","),
    );
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `parkflow-audit-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  showToast("CSV report downloaded.", "success");
}

/*Toast Notification*/

function showToast(msg, variant = "primary") {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = `toast align-items-center text-bg-${variant} border-0`;
  el.setAttribute("role", "alert");
  el.innerHTML = `
      <div class="d-flex">
        <div class="toast-body fw-medium">${msg}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `;
  stack.appendChild(el);
  const toast = new bootstrap.Toast(el, { delay: 3000 });
  toast.show();
  el.addEventListener("hidden.bs.toast", () => el.remove());
}

/* ==========================================================================
   PARKEAS v2 — helpers, live team presence, location menu, plate finder,
   top-down lot, KPI + occupancy chart. (Replaces the old versions above.)
   ========================================================================== */
const $ = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, "0");
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const initialsOf = (name) =>
  String(name)
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function timeAgo(ms) {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`;
}

// "WP CBA 1234" -> province tag + number, drawn like a number plate
function plateChip(no) {
  const m = String(no).match(/^([A-Za-z]{2})\s+(.+)$/);
  return m
    ? `<span class="plate"><b>${esc(m[1].toUpperCase())}</b><span>${esc(m[2].toUpperCase())}</span></span>`
    : `<span class="plate"><span>${esc(String(no).toUpperCase())}</span></span>`;
}

const CAR_SVG = `<svg class="car" viewBox="0 0 40 72" aria-hidden="true"><rect x="5" y="2" width="30" height="68" rx="13" fill="currentColor"/><rect x="10" y="15" width="20" height="12" rx="4" fill="#0c1016" opacity=".6"/><rect x="10" y="46" width="20" height="10" rx="4" fill="#0c1016" opacity=".5"/><rect x="2" y="13" width="4" height="8" rx="2" fill="currentColor"/><rect x="34" y="13" width="4" height="8" rx="2" fill="currentColor"/></svg>`;

function siteFloors(siteId) {
  const ids = DB.buildings
    .filter((b) => b.siteId === siteId)
    .map((b) => b.buildingId);
  return DB.floors.filter((f) => ids.includes(f.buildingId));
}

// usable bays vs. parked cars for one site
function siteStats(siteId) {
  const floors = siteFloors(siteId);
  const spots = floors.reduce((s, f) => s + Number(f.totalSpots), 0);
  const off = floors.reduce((s, f) => s + (f.inactiveSlots?.length || 0), 0);
  const taken = DB.parkings.filter(
    (p) => p.siteId === siteId && p.status === "Active",
  ).length;
  return { floors: floors.length, spots, off, taken, total: spots - off };
}

// count-up only the first time a number appears
function setStat(id, value) {
  const el = $(id);
  if (!el) return;
  el._target = value;
  if (el.dataset.ready) {
    el.textContent = value;
    return;
  }
  el.dataset.ready = "1";
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 700);
    el.textContent = Math.round(el._target * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function removeSiteCascade(siteId) {
  const bIds = DB.buildings
    .filter((b) => b.siteId === siteId)
    .map((b) => b.buildingId);
  DB.floors = DB.floors.filter((f) => !bIds.includes(f.buildingId));
  DB.buildings = DB.buildings.filter((b) => b.siteId !== siteId);
  DB.parkings = DB.parkings.filter((p) => p.siteId !== siteId);
  DB.sites = DB.sites.filter((s) => s.siteId !== siteId);
}

/* ---------- Team & live presence (sandbox simulation) ---------- */
const Presence = { status: {}, seen: {} };

function sessionUser() {
  const email = localStorage.getItem("parkeas_session");
  return (
    DB.users.find((u) => u.emailId === email) ||
    DB.users.find((u) => u.role === "System Owner") ||
    DB.users[0]
  );
}

function presenceOf(u) {
  if (u.userId === sessionUser()?.userId) return "online";
  return Presence.status[u.userId] || "offline";
}

function initPresence() {
  DB.users.forEach((u) => {
    Presence.status[u.userId] = Math.random() < 0.6 ? "online" : "offline";
    Presence.seen[u.userId] = Date.now() - Math.random() * 40 * 60000;
  });
  setInterval(tickPresence, 7000);
  setInterval(renderTeam, 30000);
}

function tickPresence() {
  const me = sessionUser()?.userId;
  const pool = DB.users.filter((u) => u.userId !== me);
  if (!pool.length) return;
  const u = pool[Math.floor(Math.random() * pool.length)];
  const wasOn = presenceOf(u) === "online";
  if (Math.random() < (wasOn ? 0.35 : 0.55)) {
    Presence.status[u.userId] = wasOn ? "offline" : "online";
    Presence.seen[u.userId] = Date.now();
    renderTeam();
  }
}

function renderTeam() {
  const list = $("teamList");
  if (!list) return;
  const me = sessionUser();
  DB.users.forEach((u) => {
    if (!(u.userId in Presence.seen)) Presence.seen[u.userId] = Date.now();
  });
  const owner = (u) => (u.role === "System Owner" ? 1 : 0);
  const online = (u) => (presenceOf(u) === "online" ? 1 : 0);
  const users = [...DB.users].sort(
    (a, b) => owner(b) - owner(a) || online(b) - online(a),
  );
  $("teamOnlineCount").textContent = `${users.filter(online).length} online`;
  list.innerHTML = users
    .map((u) => {
      const on = online(u);
      const sub =
        u.userId === me?.userId
          ? "You · online"
          : on
            ? "Online now"
            : `Seen ${timeAgo(Presence.seen[u.userId])}`;
      return `<li class="member ${on ? "online" : ""} ${owner(u) ? "owner" : ""}" role="button" tabindex="0" onclick="openMemberModal(${u.userId})" onkeydown="if(event.key==='Enter')openMemberModal(${u.userId})">
        <span class="avatar">${esc(initialsOf(u.fullName))}</span>
        <div><div class="member-name">${esc(u.fullName)}</div><div class="member-sub">${sub}</div></div>
        ${owner(u) ? '<span class="member-role">Owner</span>' : ""}
      </li>`;
    })
    .join("");
  if (me) {
    $("navUserName").textContent = me.fullName;
    $("navUserInitials").textContent = initialsOf(me.fullName);
    $("navUserRole").textContent = me.role;
  }
}

/* ---------- Location switcher, route, selectors ---------- */
function syncHierarchySelectors() {
  if (!DB.sites.some((s) => s.siteId === State.siteId))
    State.siteId = DB.sites[0]?.siteId;
  const site = DB.sites.find((s) => s.siteId === State.siteId);
  if (!site) return;
  const client = DB.clients.find((c) => c.clientId === site.clientId);

  const blds = DB.buildings.filter((b) => b.siteId === site.siteId);
  if (!blds.some((b) => b.buildingId === State.buildingId))
    State.buildingId = blds[0]?.buildingId;
  const flrs = DB.floors.filter((f) => f.buildingId === State.buildingId);
  if (!flrs.some((f) => f.floorId === State.floorId))
    State.floorId = flrs[0]?.floorId;

  $("ovBuildingSelect").innerHTML = blds
    .map(
      (b) =>
        `<option value="${b.buildingId}" ${b.buildingId === State.buildingId ? "selected" : ""}>${esc(b.buildingName)}</option>`,
    )
    .join("");
  $("ovFloorSelect").innerHTML = flrs
    .map(
      (f) =>
        `<option value="${f.floorId}" ${f.floorId === State.floorId ? "selected" : ""}>${esc(f.floorName)}</option>`,
    )
    .join("");

  const bld = blds.find((b) => b.buildingId === State.buildingId);
  const flr = flrs.find((f) => f.floorId === State.floorId);
  $("bcClient").textContent = client ? client.clientName : "Client";
  $("bcSite").textContent = site.siteName;
  $("bcBuilding").textContent = bld ? bld.buildingName : "No building";
  $("locClient").textContent = client ? client.clientName : "Client";
  $("locSite").textContent = site.siteName;
  $("overviewLayoutHeading").textContent =
    `Parking Layout – ${bld ? bld.buildingName : "—"}${flr ? " (" + flr.floorName + ")" : ""}`;

  $("locMenu").innerHTML = DB.clients
    .map((c) => {
      const items = DB.sites
        .filter((s) => s.clientId === c.clientId)
        .map((s) => {
          const st = siteStats(s.siteId);
          const pct = st.total ? Math.round((st.taken / st.total) * 100) : 0;
          return `<button class="loc-item ${s.siteId === State.siteId ? "active" : ""}" onclick="onGlobalSiteChange(${s.siteId})">
            <div class="d-flex"><span>${esc(s.siteName)}</span><small>${st.taken}/${st.total} bays</small></div>
            <div class="mini-meter"><i style="width:${pct}%"></i></div></button>`;
        })
        .join("");
      return items
        ? `<div class="loc-group">${esc(c.clientName)}</div>${items}`
        : "";
    })
    .join("");

  const filter = $("chartSiteFilter");
  const keep = filter.value || "ALL";
  filter.innerHTML =
    `<option value="ALL">All Sites</option>` +
    DB.sites
      .map((s) => `<option value="${s.siteId}">${esc(s.siteName)}</option>`)
      .join("");
  filter.value = [...filter.options].some((o) => o.value === keep)
    ? keep
    : "ALL";
}

/* ---------- Plate finder ---------- */
function closePlateResults() {
  $("plateResults")?.classList.remove("open");
}

function onQuickPlateSearch(val) {
  const box = $("plateResults");
  const q = val.replace(/\s+/g, "").toLowerCase();
  if (!q) return closePlateResults();
  const hits = DB.parkings
    .filter((p) => p.vehicleNo.replace(/\s+/g, "").toLowerCase().includes(q))
    .sort(
      (a, b) =>
        (b.status === "Active") - (a.status === "Active") ||
        new Date(b.inTime) - new Date(a.inTime),
    )
    .slice(0, 5);
  box.innerHTML = hits.length
    ? hits
        .map((p) => {
          const bld = DB.buildings.find((b) => b.buildingId === p.buildingId);
          const isIn = p.status === "Active";
          return `<button class="res-row" onclick="openPlateResult(${p.parkingId})">${plateChip(p.vehicleNo)}
            <span>${esc(bld?.buildingName || "")}</span>
            <span class="ms-auto ${isIn ? "text-warning" : ""}">${isIn ? "Parked · Bay " + pad2(p.spotNo) : "Left"}</span></button>`;
        })
        .join("")
    : `<div class="res-empty">No vehicle matches “${esc(val.trim())}”.</div>`;
  box.classList.add("open");
}

function openPlateResult(id) {
  const rec = DB.parkings.find((p) => p.parkingId === Number(id));
  closePlateResults();
  if (!rec) return;
  if (rec.status === "Active") return openCheckOutModal(rec.parkingId);
  $("filterLogPlate").value = rec.vehicleNo;
  navigateTo("logs");
  renderVehicleLogs();
}

function onPlateKey(e) {
  if (e.key === "Enter" && e.target.value.trim()) {
    $("filterLogPlate").value = e.target.value.trim();
    closePlateResults();
    navigateTo("logs");
    renderVehicleLogs();
  }
  if (e.key === "Escape") {
    e.target.value = "";
    closePlateResults();
    e.target.blur();
  }
}

function bindShortcuts() {
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)
    ) {
      e.preventDefault();
      $("globalPlateSearch").focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".plate-finder")) closePlateResults();
  });
}

/* ---------- KPI cards ---------- */
function updateKPIs() {
  const st = siteStats(State.siteId);
  const free = Math.max(0, st.total - st.taken);
  const pct = (n) => (st.total ? Math.round((n / st.total) * 100) : 0);
  setStat("kpiTotalSpots", st.spots);
  setStat("kpiAvailableSpots", free);
  setStat("kpiOccupiedSpots", st.taken);
  setStat(
    "kpiActiveVehicles",
    DB.parkings.filter((p) => p.status === "Active").length,
  );
  $("kpiTotalNote").textContent =
    `${st.floors} floors · ${st.off} out of service`;
  $("kpiAvailNote").textContent = `${pct(free)}% of usable bays`;
  $("kpiOccNote").textContent = `${pct(st.taken)}% full`;
  $("kpiActNote").textContent = "inside, across all sites";
  $("kpiAvailBar").style.width = pct(free) + "%";
  $("kpiOccBar").style.width = pct(st.taken) + "%";
}

/* ---------- Top-down lot ---------- */
function renderOverviewBays() {
  State.floorId = Number($("ovFloorSelect").value) || State.floorId;
  const floor = DB.floors.find((f) => f.floorId === State.floorId);
  const top = $("ovBayRowTop");
  const bot = $("ovBayRowBottom");
  if (!floor) {
    top.innerHTML = '<div class="empty">No floors in this building yet.</div>';
    bot.innerHTML = "";
    return;
  }
  const active = DB.parkings.filter(
    (p) => p.floorId === floor.floorId && p.status === "Active",
  );
  const off = new Set(floor.inactiveSlots || []);
  const half = Math.ceil(floor.totalSpots / 2);
  top.style.setProperty("--cols", half);
  bot.style.setProperty("--cols", half);

  let topHtml = "";
  let botHtml = "";
  for (let i = 1; i <= floor.totalSpots; i++) {
    const rec = active.find((p) => Number(p.spotNo) === i);
    const state = off.has(i) ? "inactive" : rec ? "occupied" : "available";
    const body =
      state === "occupied"
        ? CAR_SVG
        : state === "available"
          ? '<i class="bi bi-p-lg bay-ph"></i>'
          : '<i class="bi bi-cone-striped bay-ph"></i>';
    const tag =
      state === "occupied"
        ? esc(rec.vehicleNo)
        : state === "available"
          ? "FREE"
          : "OUT";
    const cell = `<div class="bay bay-${state}" role="button" tabindex="0" title="Bay ${pad2(i)}"
        onclick="onBayClick(${floor.floorId}, ${i})" onkeydown="if(event.key==='Enter')onBayClick(${floor.floorId}, ${i})">
        <span class="bay-no">${pad2(i)}</span>${body}<span class="bay-tag">${tag}</span></div>`;
    if (i <= half) topHtml += cell;
    else botHtml += cell;
  }
  top.innerHTML = topHtml;
  bot.innerHTML = botHtml;
}

function onBayClick(floorId, spot) {
  const floor = DB.floors.find((f) => f.floorId === floorId);
  const rec = DB.parkings.find(
    (p) =>
      p.floorId === floorId &&
      Number(p.spotNo) === spot &&
      p.status === "Active",
  );
  if ((floor.inactiveSlots || []).includes(spot))
    return showToast(`Bay ${pad2(spot)} is out of service.`, "secondary");
  if (rec) return openCheckOutModal(rec.parkingId);
  openCheckInModal(floorId, spot);
}

function toggleSpotService(floorId, spot) {
  const floor = DB.floors.find((f) => f.floorId === floorId);
  if (!floor) return;
  if (
    DB.parkings.some(
      (p) =>
        p.floorId === floorId &&
        Number(p.spotNo) === spot &&
        p.status === "Active",
    )
  )
    return showToast(
      `Bay ${pad2(spot)} has a vehicle in it. Check it out first.`,
      "warning",
    );
  if (Config.liveMode)
    return showToast(
      "Spot status changes are available in Sandbox mode only.",
      "info",
    );
  const set = new Set(floor.inactiveSlots || []);
  set.has(spot) ? set.delete(spot) : set.add(spot);
  floor.inactiveSlots = [...set].sort((a, b) => a - b);
  persistDB();
  showToast(
    `Bay ${pad2(spot)} ${set.has(spot) ? "taken out of service" : "back in service"}.`,
    "info",
  );
  refreshUI();
}

/* ---------- Activity feed ---------- */
function renderRecentActivity() {
  const events = [];
  DB.parkings
    .filter((p) => p.siteId === State.siteId)
    .forEach((p) => {
      events.push({ p, type: "in", at: new Date(p.inTime).getTime() });
      if (p.outTime)
        events.push({ p, type: "out", at: new Date(p.outTime).getTime() });
    });
  events.sort((a, b) => b.at - a.at);
  $("recentActivityListGroup").innerHTML =
    events
      .slice(0, 6)
      .map(({ p, type, at }) => {
        const bld = DB.buildings.find((b) => b.buildingId === p.buildingId);
        const flr = DB.floors.find((f) => f.floorId === p.floorId);
        const isIn = type === "in";
        return `<li class="act-item act-${type}">
          <span class="act-dot"><i class="bi ${isIn ? "bi-box-arrow-in-right" : "bi-box-arrow-right"}"></i></span>
          <div>${plateChip(p.vehicleNo)}<div class="act-where">${esc(bld?.buildingName || "")} · ${esc(flr?.floorName || "")} · Bay ${pad2(p.spotNo)}</div></div>
          <div class="act-when"><b>${isIn ? "Check-In" : "Check-Out"}</b>${new Date(at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
        </li>`;
      })
      .join("") ||
    '<li class="empty">No vehicle movement at this site yet.</li>';
}

/* ---------- Live Parking: keep the person's filters across refreshes ---------- */
function initLiveFilters() {
  const prev = [
    "liveClientFilter",
    "liveSiteFilter",
    "liveBuildingFilter",
    "liveFloorFilter",
  ].map((id) => $(id).value);
  const restore = (id, v) => {
    const el = $(id);
    if (v && [...el.options].some((o) => o.value === v)) el.value = v;
  };
  $("liveClientFilter").innerHTML = DB.clients
    .map((c) => `<option value="${c.clientId}">${esc(c.clientName)}</option>`)
    .join("");
  restore("liveClientFilter", prev[0]);
  onLiveCascade("client");
  restore("liveSiteFilter", prev[1]);
  onLiveCascade("site");
  restore("liveBuildingFilter", prev[2]);
  onLiveCascade("building");
  restore("liveFloorFilter", prev[3]);
  renderLiveParkingView();
}

/* ---------- Sign in ---------- */
async function handleOperatorLogin(e) {
  e.preventDefault();
  const emailId = $("loginEmailInput").value.trim();
  try {
    await SmartParkingAPI.login({
      emailId,
      password: $("loginPasswordInput").value,
    });
    const known = DB.users.find(
      (u) => u.emailId.toLowerCase() === emailId.toLowerCase(),
    );
    if (!known) throw new Error("No operator is registered with that email.");
    localStorage.setItem("parkeas_session", known.emailId);
    bootstrap.Modal.getInstance($("loginModal")).hide();
    showToast(`Signed in as ${known.fullName}`, "success");
    renderTeam();
  } catch (err) {
    showToast(err.message, "danger");
  }
}

function syncSettingsUI() {
  $("liveModeSwitch").checked = Config.liveMode;
  $("apiBaseUrlField").value = Config.apiBase;
  $("sidebarModeBadge").textContent = Config.liveMode ? "Live API" : "Sandbox";
}

/* ---------- Occupancy chart: follows the site filter, ends on the real figure ---------- */
function updateOverviewChart() {
  const canvas = $("overviewOccupancyChart");
  if (typeof Chart === "undefined" || !canvas) return;
  const siteVal = $("chartSiteFilter").value || "ALL";
  const range = $("chartRangeFilter").value;
  const ids =
    siteVal === "ALL" ? DB.sites.map((s) => s.siteId) : [Number(siteVal)];
  let total = 0;
  let taken = 0;
  ids.forEach((id) => {
    const st = siteStats(id);
    total += st.total;
    taken += st.taken;
  });
  const nowPct = total ? Math.round((taken / total) * 100) : 0;
  const seed = ids.reduce((a, b) => a + b, 0);
  const week = range === "7d";
  const labels = week
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    : ["12AM", "4AM", "8AM", "12PM", "4PM", "8PM", "Now"];
  const shape = week
    ? [70, 80, 85, 88, 93, 58, 44]
    : [30, 34, 62, 80, 90, 72, 46];
  const occ = shape.map((v, i) =>
    Math.max(5, Math.min(98, v + ((seed * (i + 3)) % 9) - 4)),
  );
  occ[occ.length - 1] = nowPct;
  const free = occ.map((v) => Math.round((total * (100 - v)) / 100));

  $("chartNow").textContent = nowPct + "%";
  $("chartPeak").textContent = Math.max(...occ) + "%";
  $("chartAvg").textContent =
    Math.round(occ.reduce((a, b) => a + b, 0) / occ.length) + "%";

  State.charts.overview?.destroy();
  Chart.defaults.font.family = "Barlow, system-ui, sans-serif";
  State.charts.overview = new Chart(canvas, {
    data: {
      labels,
      datasets: [
        {
          type: "line",
          label: "Occupancy %",
          data: occ,
          yAxisID: "y",
          order: 1,
          tension: 0.4,
          borderWidth: 3,
          borderColor: "#3d8bff",
          pointBackgroundColor: "#0c1016",
          pointBorderColor: "#3d8bff",
          pointBorderWidth: 2,
          pointRadius: 4,
          fill: true,
          backgroundColor: (c) => {
            const a = c.chart.chartArea;
            if (!a) return "rgba(61,139,255,.2)";
            const g = c.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom);
            g.addColorStop(0, "rgba(61,139,255,.35)");
            g.addColorStop(1, "rgba(61,139,255,0)");
            return g;
          },
        },
        {
          type: "bar",
          label: "Free bays",
          data: free,
          yAxisID: "y1",
          order: 2,
          backgroundColor: "rgba(46,204,143,.28)",
          borderRadius: 6,
          maxBarThickness: 46,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "bottom",
          labels: { usePointStyle: true, boxWidth: 8, color: "#c3ccd8" },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: { callback: (v) => v + "%" },
          grid: { color: "rgba(255,255,255,.05)" },
        },
        y1: {
          beginAtZero: true,
          position: "right",
          grid: { drawOnChartArea: false },
        },
        x: { grid: { display: false } },
      },
    },
  });
}

function refreshUI() {
  syncHierarchySelectors();
  updateKPIs();
  renderOverviewBays();
  renderRecentActivity();
  initLiveFilters();
  renderSitesGrid();
  renderFloorsTable();
  renderVehicleLogs();
  updateReportsView();
  renderClientsAndUsers();
  updateOverviewChart();
  renderTeam();
}

/* ---------- Team member details ---------- */
function openMemberModal(id) {
  const u = DB.users.find((x) => x.userId === Number(id));
  if (!u) return;
  const client = DB.clients.find((c) => c.clientId === u.clientId);
  const on = presenceOf(u) === "online";
  const isMe = sessionUser()?.userId === u.userId;
  $("mmAvatar").textContent = initialsOf(u.fullName);
  $("mmAvatar").className = "avatar avatar-lg" + (on ? " online" : "");
  $("mmName").textContent = u.fullName;
  $("mmRole").textContent = u.role;
  $("mmStatus").style.color = on ? "var(--free)" : "";
  $("mmStatus").textContent = isMe
    ? "You · signed in"
    : on
      ? "Online now"
      : `Last seen ${timeAgo(Presence.seen[u.userId] || Date.now())}`;
  $("mmEmail").textContent = u.emailId;
  $("mmClient").textContent = client ? client.clientName : "—";
  $("mmId").textContent = "#" + u.userId;
  $("mmSwitch").classList.toggle("d-none", isMe);
  $("mmSwitch").onclick = () => {
    localStorage.setItem("parkeas_session", u.emailId);
    bootstrap.Modal.getInstance($("memberModal")).hide();
    showToast(`Switched to ${u.fullName}`, "success");
    renderTeam();
  };
  new bootstrap.Modal($("memberModal")).show();
}
