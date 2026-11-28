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
      userId: 101,
      clientId: 1,
      fullName: "Sarosha Rashmika",
      emailId: "sarosha@novaholdings.lk",
      role: "Admin",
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
  const raw = localStorage.getItem("parkflow_bs5_db");
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (_) {}
  }
  const clone = JSON.parse(JSON.stringify(DEFAULT_DATA));
  localStorage.setItem("parkflow_bs5_db", JSON.stringify(clone));
  return clone;
}

let DB = loadSandboxStore();
const persistDB = () =>
  localStorage.setItem("parkflow_bs5_db", JSON.stringify(DB));

const Config = {
  liveMode: localStorage.getItem("parkflow_bs5_live") === "true",
  apiBase:
    localStorage.getItem("parkflow_bs5_base") ||
    "https://your-api-domain.com/api",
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
        role: "Admin",
      },
    };
  }

  static async register(user) {
    if (Config.liveMode)
      return this.request("POST", "/SmartParking/register", user);
    const created = { userId: Date.now(), role: "Operator", ...user };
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
    DB.sites = DB.sites.filter((s) => s.siteId !== Number(id));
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
  syncSettingsUI();
  initCharts();
  refreshUI();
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
  document.getElementById("miniStatusSyncedTime").textContent =
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/*Overview Dashboard Logic*/

function syncHierarchySelectors() {
  const siteSel = document.getElementById("navSiteSelect");
  siteSel.innerHTML = DB.sites
    .map(
      (s) =>
        `<option value="${s.siteId}" ${s.siteId === State.siteId ? "selected" : ""}>${s.siteName}</option>`,
    )
    .join("");

  const site = DB.sites.find((s) => s.siteId === State.siteId) || DB.sites[0];
  State.siteId = site.siteId;
  const client = DB.clients.find((c) => c.clientId === site.clientId);

  const blds = DB.buildings.filter((b) => b.siteId === site.siteId);
  if (!blds.some((b) => b.buildingId === State.buildingId)) {
    State.buildingId = blds[0]?.buildingId || 1;
  }

  const ovBld = document.getElementById("ovBuildingSelect");
  ovBld.innerHTML = blds
    .map(
      (b) =>
        `<option value="${b.buildingId}" ${b.buildingId === State.buildingId ? "selected" : ""}>${b.buildingName}</option>`,
    )
    .join("");

  const flrs = DB.floors.filter((f) => f.buildingId === State.buildingId);
  if (!flrs.some((f) => f.floorId === State.floorId)) {
    State.floorId = flrs[0]?.floorId || 1;
  }

  const ovFlr = document.getElementById("ovFloorSelect");
  ovFlr.innerHTML = flrs
    .map(
      (f) =>
        `<option value="${f.floorId}" ${f.floorId === State.floorId ? "selected" : ""}>${f.floorName}</option>`,
    )
    .join("");

  const curBld = blds.find((b) => b.buildingId === State.buildingId);
  const curFlr = flrs.find((f) => f.floorId === State.floorId);

  document.getElementById("bcClient").textContent = client
    ? client.clientName
    : "Client";
  document.getElementById("bcSite").textContent = site.siteName;
  document.getElementById("bcBuilding").textContent = curBld
    ? curBld.buildingName
    : "Block A";
  document.getElementById("overviewLayoutHeading").textContent =
    `Parking Layout – ${curBld ? curBld.buildingName : "Block A"} (${curFlr ? curFlr.floorName : "Floor 1"})`;

  const chartSiteSel = document.getElementById("chartSiteFilter");
  chartSiteSel.innerHTML =
    `<option value="ALL">All Sites</option>` +
    DB.sites
      .map((s) => `<option value="${s.siteId}">${s.siteName}</option>`)
      .join("");
}

function onGlobalSiteChange(val) {
  State.siteId = Number(val);
  refreshUI();
}

function onOverviewBuildingChange() {
  State.buildingId = Number(document.getElementById("ovBuildingSelect").value);
  refreshUI();
}

function onQuickPlateSearch(val) {
  if (!val.trim()) return;
  document.getElementById("filterLogPlate").value = val.trim();
  navigateTo("logs");
  renderVehicleLogs();
}

function updateKPIs() {
  const totalSpots = DB.floors.reduce(
    (sum, f) => sum + Number(f.totalSpots),
    0,
  );
  const inactive = DB.floors.reduce(
    (sum, f) => sum + (f.inactiveSlots?.length || 0),
    0,
  );
  const occupied = DB.parkings.filter((p) => p.status === "Active").length;
  const available = Math.max(0, totalSpots - occupied - inactive);

  document.getElementById("kpiTotalSpots").textContent = totalSpots;
  document.getElementById("kpiAvailableSpots").textContent = available;
  document.getElementById("kpiOccupiedSpots").textContent = occupied;
  document.getElementById("kpiActiveVehicles").textContent = DB.parkings.length;
}

function renderOverviewBays() {
  State.floorId =
    Number(document.getElementById("ovFloorSelect").value) || State.floorId;
  const floor =
    DB.floors.find((f) => f.floorId === State.floorId) || DB.floors[0];
  const activeOnFloor = DB.parkings.filter(
    (p) => p.floorId === floor.floorId && p.status === "Active",
  );
  const inactiveSet = new Set(floor.inactiveSlots || []);

  const rowTop = document.getElementById("ovBayRowTop");
  const rowBot = document.getElementById("ovBayRowBottom");
  rowTop.innerHTML = "";
  rowBot.innerHTML = "";

  const limit = Math.min(20, floor.totalSpots);
  for (let i = 1; i <= limit; i++) {
    const occRec = activeOnFloor.find((p) => Number(p.spotNo) === i);
    const isInactive = inactiveSet.has(i);
    const label = String(i).padStart(2, "0");

    const bay = document.createElement("div");
    bay.className = `parking-bay d-flex flex-column align-items-center justify-content-between p-1 text-center ${
      isInactive ? "bay-inactive" : occRec ? "bay-occupied" : "bay-available"
    }`;

    bay.innerHTML = `
        <span class="fw-bold small">${label}</span>
        <span class="badge ${isInactive ? "text-bg-dark" : occRec ? "text-bg-dark" : "bg-white text-success"}" style="font-size:0.6rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;">
          ${isInactive ? "OFF" : occRec ? occRec.vehicleNo : "FREE"}
        </span>
      `;

    bay.onclick = () => {
      if (isInactive) {
        showToast(`Bay ${label} is marked Inactive.`, "secondary");
      } else if (occRec) {
        openCheckOutModal(occRec.parkingId);
      } else {
        openCheckInModal(floor.floorId, i);
      }
    };

    if (i <= 10) rowTop.appendChild(bay);
    else rowBot.appendChild(bay);
  }
}

function renderRecentActivity() {
  const listGroup = document.getElementById("recentActivityListGroup");
  listGroup.innerHTML = DB.parkings
    .slice(0, 5)
    .map((rec) => {
      const bld = DB.buildings.find((b) => b.buildingId === rec.buildingId);
      const flr = DB.floors.find((f) => f.floorId === rec.floorId);
      const isIn = rec.status === "Active";
      const ts = new Date(isIn ? rec.inTime : rec.outTime || rec.inTime);

      return `
        <li class="list-group-item bg-transparent d-flex align-items-center justify-content-between gap-2 py-2 px-3">
          <div class="d-flex align-items-center gap-2 min-w-0">
            <span class="badge ${isIn ? "text-bg-primary" : "text-bg-warning"} p-2 rounded-3">
              <i class="bi bi-car-front-fill"></i>
            </span>
            <div class="min-w-0">
              <div class="fw-bold text-white small text-truncate">${rec.vehicleNo}</div>
              <div class="text-secondary" style="font-size:0.74rem;">
                ${bld ? bld.buildingName : "Block A"} &bull; ${flr ? flr.floorName : "Floor 1"} (Bay ${String(rec.spotNo).padStart(2, "0")})
              </div>
            </div>
          </div>
          <div class="text-end flex-shrink-0">
            <span class="badge ${isIn ? "text-bg-success" : "text-bg-warning"}">${isIn ? "Check-In" : "Check-Out"}</span>
            <div class="text-secondary mt-1" style="font-size:0.68rem;">${ts.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
          </div>
        </li>
      `;
    })
    .join("");
}

/* Live Parking View */

function initLiveFilters() {
  const cSel = document.getElementById("liveClientFilter");
  cSel.innerHTML = DB.clients
    .map((c) => `<option value="${c.clientId}">${c.clientName}</option>`)
    .join("");
  onLiveCascade("client");
}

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
              Check-Out (MarExit)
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
    html += `<span class="badge ${cls} p-2" style="min-width:44px;">${String(i).padStart(2, "0")}</span>`;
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
  await SmartParkingAPI.deleteFloor(id);
  showToast("Floor removed.", "info");
  refreshUI();
}

async function deleteParkingAction(id) {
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
  await SmartParkingAPI.deleteUserById(id);
  showToast("Operator removed.", "info");
  refreshUI();
}

async function handleOperatorLogin(e) {
  e.preventDefault();
  const emailId = document.getElementById("loginEmailInput").value.trim();
  const res = await SmartParkingAPI.login({
    emailId,
    password: document.getElementById("loginPasswordInput").value,
  });
  const name = res.data?.fullName || emailId.split("@")[0];
  document.getElementById("navUserName").textContent = name;
  document.getElementById("navUserInitials").textContent = name
    .slice(0, 2)
    .toUpperCase();
  bootstrap.Modal.getInstance(document.getElementById("loginModal")).hide();
  showToast(`Signed in as ${name}`, "success");
}

/*API Configuration*/

function syncSettingsUI() {
  document.getElementById("liveModeSwitch").checked = Config.liveMode;
  document.getElementById("apiBaseUrlField").value = Config.apiBase;
  document.getElementById("sidebarModeBadge").textContent = Config.liveMode
    ? "Live API"
    : "Sandbox";
  document.getElementById("miniStatusModeTitle").textContent = Config.liveMode
    ? `Live API (${Config.apiBase})`
    : "Sandbox Demo Mode";
}

function saveApiConfiguration() {
  Config.liveMode = document.getElementById("liveModeSwitch").checked;
  Config.apiBase = document
    .getElementById("apiBaseUrlField")
    .value.trim()
    .replace(/\/$/, "");
  localStorage.setItem("parkflow_bs5_live", Config.liveMode);
  localStorage.setItem("parkflow_bs5_base", Config.apiBase);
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

function updateOverviewChart() {
  if (!State.charts.overview) return;
  const range = document.getElementById("chartRangeFilter").value;
  if (range === "7d") {
    State.charts.overview.data.labels = [
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
      "Sun",
    ];
    State.charts.overview.data.datasets[0].data = [72, 81, 86, 89, 94, 60, 45];
    State.charts.overview.data.datasets[1].data = [44, 34, 28, 22, 16, 56, 72];
  } else {
    State.charts.overview.data.labels = [
      "12AM",
      "4AM",
      "8AM",
      "12PM",
      "4PM",
      "8PM",
      "12AM",
    ];
    State.charts.overview.data.datasets[0].data = [35, 38, 68, 84, 92, 74, 48];
    State.charts.overview.data.datasets[1].data = [78, 74, 48, 32, 24, 42, 68];
  }
  State.charts.overview.update();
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
