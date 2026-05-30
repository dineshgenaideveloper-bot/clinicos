// src/config/navItems.js

export const navItems = [

  // ─── Admin ─────────────────────────────────────────────────────────
  {
    path: '/dashboard',
    label: 'Dashboard',
    icon: 'M3 3h8v8H3V3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z',
    roles: ['admin'],
  },
  {
    path: '/tokens',
    label: 'Tokens',
    icon: 'M4 7V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 1 0 0 4v2a2 2 0 1 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 1 0 0-4v-2a2 2 0 1 0 0-4z M9 12h6',
    roles: ['admin'],
  },
  {
    path: '/doctorscallboard',
    label: 'Call Board',
    icon: 'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 21h8 M12 17v4',
    roles: ['admin'],
  },
  {
    path: '/patients',
    label: 'Patients',
    icon: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z',
    roles: ['admin'],
  },
  {
    path: '/staff',
    label: 'Staff',
    icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
    roles: ['admin'],
  },
  {
    path: '/staffloginaccess',
    label: 'Login Access',
    icon: 'M12 2l7 4v5c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V6l7-4z M9 12l2 2 4-4',
    roles: ['admin'],
  },
  {
    path: '/vendors',
    label: 'Vendors',
    icon: 'M2 9l1-5h18l1 5v1a2 2 0 0 1-2 2h-1v8H5v-8H4a2 2 0 0 1-2-2V9z M9 11v8 M15 11v8',
    roles: ['admin'],
  },
  {
    path: '/purchaseorder',
    label: 'Purchase Order',
    icon: 'M9 2h6a2 2 0 0 1 2 2v2h3v16H4V6h3V4a2 2 0 0 1 2-2z M9 6h6 M8 11h8 M8 15h8 M8 19h5',
    roles: ['admin'],
  },
  {
    path: '/inventory',
    label: 'Inventory',
    icon: 'M3 7l9-4 9 4-9 4-9-4z M3 7v10l9 4 9-4V7 M12 11v10',
    roles: ['admin'],
  },
  {
    path: '/assets',
    label: 'Assets',
    icon: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96L12 12.01l8.73-5.05 M12 22.08V12',
    roles: ['admin'],
  },
  {
    path: '/bill',
    label: 'Clinic Bill',
    icon: 'M6 2h12v20l-2-1-2 1-2-1-2 1-2-1-2 1V2z M8 7h8 M8 11h8 M8 15h5',
    roles: ['admin'],
  },
  {
    path: '/subscriptionuser',
    label: 'My Subscription',
    icon: 'M3 6h18v12H3V6z M3 10h18 M7 15h4',
    roles: ['admin'],
  },
  {
    path: '/stocktransaction',
    label: 'Stock Transactions',
    icon: 'M3 10h18M3 14h18M5 6h14M5 18h14',
    roles: ['admin'],
  },
  {
    path: '/departmentfieldconfig',
    label: 'Departmentfield Config',
    icon: 'M3 10h18M3 14h18M5 6h14M5 18h14',
    roles: ['admin'],
  },
  // ─── SAAS Admin ────────────────────────────────────────────────────
  {
    path: '/saasdashboard',
    label: 'SAAS Dashboard',
    icon: 'M5 20V10 M12 20V4 M19 20v-7',
    roles: ['clinicossaassadmin'],
  },
  {
    path: '/billings',
    label: 'Billings',
    icon: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z M3 11h18 M7 15h4',
    roles: ['clinicossaassadmin', 'admin'],
  },
  {
    path: '/clinic',
    label: 'Clinic',
    icon: 'M3 21V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v16 M9 21V9h6v12 M10 13h4 M12 11v4',
    roles: ['clinicossaassadmin'],
  },
  {
    path: '/departments',
    label: 'Departments',
    icon: 'M3 3h7v7H3V3z M14 3h7v7h-7V3z M3 14h7v7H3v-7z M14 14h7v7h-7v-7z',
    roles: ['clinicossaassadmin'],
  },
  {
    path: '/roles',
    label: 'Roles',
    icon: 'M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z',
    roles: ['clinicossaassadmin'],
  },
  {
    path: '/features',
    label: 'Features',
    icon: 'M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5L12 2z',
    roles: ['clinicossaassadmin'],
  },
  {
    path: '/users',
    label: 'Users',
    icon: 'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M4 22v-2a6 6 0 0 1 12 0v2 M19 8l1 1 2-2',
    roles: ['clinicossaassadmin'],
  },
  {
    path: '/loginprice',
    label: 'Login Price',
    icon: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
    roles: ['clinicossaassadmin'],
  },
  {
    path: '/subscriptionssetup',
    label: 'Subscription Setup',
    icon: 'M12 2l9 5-9 5-9-5 9-5z M3 12l9 5 9-5 M3 17l9 5 9-5',
    roles: ['clinicossaassadmin'],
  },
];