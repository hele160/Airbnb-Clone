import PropTypes from 'prop-types'
import React, { memo } from 'react'
import classNames from 'classnames'

import { TabsWrapper } from './style'

const SectionTabs = memo((props) => {
  const { tabNames = [], tabClick } = props
  const [currentIndex, setCurrentIndex] = React.useState(0)

  const onClickItemHandle = (index,item) => {
    setCurrentIndex(index)
    tabClick(item)
  }
  return (
    <TabsWrapper>
      {
        tabNames.map((item,index) => {
          // 通过classnames库来动态设置className，item元素的className为"item"，当currentIndex等于index时，添加active类
          return <div className={classNames("item",{ active: currentIndex === index})}
          key={index} onClick={() => onClickItemHandle(index,item)} >
            {item}
          </div>
        })
      }
    </TabsWrapper>
  )
})

SectionTabs.propTypes = {
  tabNames: PropTypes.array
}

export default SectionTabs