/**
 * RBAC types and legacy resource/action gates.
 * Effective permission codes live in user.permissions (JWT + GET /api/permission/user/:id).
 */
import { userCanAccessResourceAction } from './permissions';
/**
 * @deprecated Backend no longer exposes a static role→permission map. Returns [].
 */
export function getPermissionsForRole(_role) {
    return [];
}
/**
 * Check access using effective permission codes on the user (not role matrix).
 */
export function canAccess(user, resource, action) {
    return userCanAccessResourceAction(user, resource, action);
}
