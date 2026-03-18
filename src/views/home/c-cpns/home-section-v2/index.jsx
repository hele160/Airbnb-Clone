import PropTypes from 'prop-types'
import React, { memo } from 'react'

import { SectionV2Wrapper } from './style'

const HomeSectioinV2 = memo((props) => {
  const { name } = props
  return (
    <SectionV2Wrapper>index</SectionV2Wrapper>
  )
})

HomeSectioinV2.propTypes = {}

export default HomeSectioinV2