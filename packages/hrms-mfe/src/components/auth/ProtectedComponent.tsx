'use client'

import {
  ProtectedByPermissions,
  type ProtectedByPermissionsProps,
} from '@etelios/shared'

type LegacyProps = {
  /** @deprecated Ignored. */
  userRole?: string
  redirectTo?: string
  userPermissions?: string[]
}

export type ProtectedComponentProps = ProtectedByPermissionsProps & LegacyProps

export default function ProtectedComponent({
  userRole: _userRole,
  redirectTo,
  userPermissions,
  ...rest
}: ProtectedComponentProps) {
  void _userRole
  return (
    <ProtectedByPermissions
      {...rest}
      extraPermissionStrings={userPermissions}
      dashboardHref={redirectTo}
      loading={null}
    />
  )
}
