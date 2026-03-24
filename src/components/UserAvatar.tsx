interface UserAvatarProps {
  name: string
  size?: 'sm' | 'lg'
}

export function UserAvatar({ name, size = 'sm' }: UserAvatarProps) {
  const sizeClass = size === 'lg' ? 'w-14 text-xl' : 'w-8 text-xs'

  return (
    <div className="avatar avatar-placeholder">
      <div className={`bg-primary text-primary-content rounded-full ${sizeClass}`}>
        <span>{name.charAt(0)}</span>
      </div>
    </div>
  )
}
