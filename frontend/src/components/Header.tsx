import { ShellBar, ShellBarItem } from '@ui5/webcomponents-react'
import '@ui5/webcomponents-icons/dist/home.js'
import '@ui5/webcomponents-icons/dist/list.js'
import { useNavigate } from 'react-router-dom'

export const Header = () => {
  const navigate = useNavigate()

  return (
    <ShellBar
    primaryTitle="Single Risk Module"
      onLogoClick={() => navigate('/')}
      style={{ cursor: 'pointer' }}
    >
      <ShellBarItem icon="home" text="Home" onClick={() => navigate('/')} />
      <ShellBarItem icon="list" text="Accumulations" onClick={() => navigate('/accumulations')} />
    </ShellBar>
  )
}
