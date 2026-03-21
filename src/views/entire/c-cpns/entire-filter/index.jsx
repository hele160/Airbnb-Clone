import PropTypes from "prop-types";
import React, { memo, useState } from "react";
import classNames from "classnames";

import { FilterWrapper } from "./style";
import filterData from "@/assets/data/filter_data.json";

const EntireFilter = memo(() => {
  const [selectItems, setSelectItems] = useState("");
  function itemClickHandle(item) {
    const newItems = [...selectItems];
    if (newItems.includes(item)) {
      // 判断是否已经选中，如果选中则取消选中
      const index = newItems.findIndex((filterItem) => filterItem === item);
      newItems.splice(index, 1);
    } else {
      newItems.push(item);
    }
    setSelectItems(newItems);
  }
  return (
    <FilterWrapper>
      <div className="filter">
        {filterData.map((item) => {
          return (
            // 判断点击是否选中，选中则添加active类
            <div
              className={classNames("item", {
                active: selectItems.includes(item),
              })}
              key={item}
              onClick={() => itemClickHandle(item)}
            >
              {item}
            </div>
          );
        })}
      </div>
    </FilterWrapper>
  );
});

EntireFilter.propTypes = {};

export default EntireFilter;
