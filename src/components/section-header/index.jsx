import React, { memo } from 'react'
import PropTypes from "prop-types"
import { SectionHeaderWrapper } from './style'

// Home页面内容区的title区域组件封装(公共组件)
const SectionHeader = memo((props) => {
  const {title ,subtitle } = props
  return (
    <SectionHeaderWrapper>
      <h2 className='title'>{title}</h2>
      {subtitle && <div className='subtitle'>{subtitle}</div>}
    </SectionHeaderWrapper>
  )
})

SectionHeader.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string

}

export default SectionHeader