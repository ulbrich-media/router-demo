export interface User {
  id: string
  name: string
}

/** Placeholder current user — replace with real auth when ready. */
export const currentUser: User = {
  id: 'u1',
  name: 'Alex Demo',
}
