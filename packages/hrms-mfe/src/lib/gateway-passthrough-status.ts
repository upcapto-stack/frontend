/**
 * When proxying to the gateway, forward 4xx responses with body unchanged so clients
 * see real codes (409/412/423/428 MFA, etc.). Do not collapse these into 502.
 */
export function shouldPassthroughGatewayClientStatus(status: number): boolean {
  return Number.isFinite(status) && status >= 400 && status < 500
}
