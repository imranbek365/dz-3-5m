import React from 'react'
import s from './Box.module.scss';

export const Box = ({item}) => {
  return (
    <img className={s.picture} src={item.picture} alt="" />
  )
}
