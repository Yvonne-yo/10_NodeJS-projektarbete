// Defines all valid user roles in the application
export type Role = 'User' | 'Admin';

// Defines permissions for Role-Based Access control (RBAC)
export type Permission = 
    | 'rooms:read'
    | 'rooms:manage'
    | 'bookings:manageOwn'
    | 'bookings:manageAll'
    | 'users:manage';

// Base permissions for a regular user
// Permission[] means an array containing only valid Permission strings
const userPermissions: Permission[] = ['rooms:read', 'bookings:manageOwn'];

// Admin inherits all user permissions plus administrative rights
const adminPermissions: Permission[] = [
    ...userPermissions,
    'rooms:manage',
    'bookings:manageAll',
    'users:manage'
];

// Central mapping of each role to its allowed permissions
// Record<Role, Permission[]> is a built-in TypeScript utility type that creates a lookup table,
// guaranteeing that every defined Role ('User' and 'Admin') is mapped to an array of valid Permissions.
export const permissions: Record<Role, Permission[]> = {
    User: userPermissions,
    Admin: adminPermissions,
};

// Object is a built-in JavaScript global object; Object.keys() extracts the keys ('User', 'Admin') as an array.
// 'as Role[]' narrows the return type from generic string[] to the specific Role union type.
export const ROLES = Object.keys(permissions) as Role[];
