import React from 'react'
import clsx from 'clsx'

const MAP = {
  India:    'chip-india',
  USA:      'chip-usa',
  UK:       'chip-uk',
  Admin:    'chip-admin',
  Employee: 'chip-employee',
}

export function CountryChip({ value }) {
  return <span className={clsx('chip', MAP[value] ?? 'chip-employee')}>{value}</span>
}
