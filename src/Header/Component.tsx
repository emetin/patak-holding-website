import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import { getPatakData } from '@/content/getPatakData'

export async function Header() {
  const headerData = await getCachedGlobal('header', 1)()

  const { logo } = await getPatakData()
  return <HeaderClient data={headerData} logo={logo} />
}
