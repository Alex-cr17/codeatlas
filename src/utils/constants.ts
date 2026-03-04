export const ACTIVE_TENANT_COOKIE_NAME = 'activeTenantId';

/* Toast Notifications Types */
export enum ToastType {
  Success = 'success',
  Error = 'error',
  Info = 'info',
  Warning = 'warning',
}

export const Roles = {
  SYSTEM_ADMIN: 'system_admin',
  OWNER: 'owner',
} as const;

export type Role = typeof Roles[keyof typeof Roles];



export const DIALOG_TYPES = {
  HABIT: {
    CREATE: 'habit:create',
    EDIT: 'habit:edit',
  },
} as const;

type DialogTypeValues<T> = T extends Record<string, infer U>
  ? U extends Record<string, string>
    ? U[keyof U]
    : never
  : never;

export type DialogType = DialogTypeValues<typeof DIALOG_TYPES>;