export interface User {
  id: string
  name: string
  role: 'admin' | 'editor' | 'viewer'
}

/** Placeholder current user — replace with real auth when ready. */
export const currentUser: User = {
  id: 'u1',
  name: 'Alex Demo',
  role: 'admin',
}
