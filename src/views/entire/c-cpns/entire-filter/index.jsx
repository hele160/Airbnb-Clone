import PropTypes from 'prop-types'
import React, { memo } from 'react'
import { FilterWrapper } from './style'
import filterData from '@/assets/data/filter_data.json'

const EntireFilter = memo(() => {
  return (
    <FilterWrapper>
      <div className="filter">
        {filterData.map(item => {
          return <div className='item' key={item} >{item}</div>
        })}
      </div>
    </FilterWrapper>
  )
})

EntireFilter.propTypes = {}

export default EntireFilter