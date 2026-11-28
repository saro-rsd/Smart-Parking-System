const DEFAULT_DATA = {
    clients: [
      { clientId: 1, clientName: 'Nova Holdings', email: 'ops@novaholdings.lk' },
      { clientId: 2, clientName: 'Orion Tech Park', email: 'parking@orionpark.lk' }
    ],
    users: [
      { userId: 101, clientId: 1, fullName: 'Sarosha Rashmika', emailId: 'sarosha@novaholdings.lk', role: 'Admin' },
      { userId: 102, clientId: 1, fullName: 'Nimal Perera', emailId: 'nimal@novaholdings.lk', role: 'Gate Supervisor' },
      { userId: 103, clientId: 2, fullName: 'Dilani Silva', emailId: 'dilani@orionpark.lk', role: 'Site Manager' }
    ],
    sites: [
      { siteId: 1, clientId: 1, siteName: 'Main Campus', city: 'Colombo 03' },
      { siteId: 2, clientId: 1, siteName: 'City Tower Annex', city: 'Colombo 02' },
      { siteId: 3, clientId: 2, siteName: 'Orion Innovation Hub', city: 'Colombo 09' }
    ],
    buildings: [
      { buildingId: 1, siteId: 1, buildingName: 'Block A' },
      { buildingId: 2, siteId: 1, buildingName: 'Block B' },
      { buildingId: 3, siteId: 2, buildingName: 'North Wing' },
      { buildingId: 4, siteId: 3, buildingName: 'Tower 01' }
    ],
    floors: [
      { floorId: 1, buildingId: 1, floorName: 'Floor 1', totalSpots: 20, inactiveSlots: [10, 14, 20] },
      { floorId: 2, buildingId: 1, floorName: 'Floor 2', totalSpots: 20, inactiveSlots: [19, 20] },
      { floorId: 3, buildingId: 2, floorName: 'Ground Floor', totalSpots: 40, inactiveSlots: [5, 18] },
      { floorId: 4, buildingId: 3, floorName: 'Basement P1', totalSpots: 40, inactiveSlots: [1, 2] }
    ],
  };